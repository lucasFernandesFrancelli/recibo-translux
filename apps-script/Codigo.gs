/**
 * Translux Recibos — backend na Planilha Google.
 *
 * Como instalar: veja apps-script/LEIAME.md (resumo: cole este arquivo em
 * Extensões > Apps Script da planilha, defina a propriedade PIN e implante
 * como "App da Web", executando como você e com acesso "Qualquer pessoa").
 *
 * O app envia POST com corpo JSON (text/plain): { pin, acao, ... }.
 * Ações: listar | emitir | salvar | excluir | importar
 */

var ABA_RECIBOS = 'Recibos';
var ABA_ASSINATURAS = 'Assinaturas';
var COLUNAS = [
  'Número', 'Data', 'Pagador', 'Tipo doc.', 'Nº documento', 'Valor (R$)',
  'Valor por extenso', 'Serviço', 'Cidade', 'Responsável',
  'Emitido em', 'Atualizado em', 'Assinatura'
];
var TAM_PEDACO = 45000; // limite de caracteres por célula é 50.000
var MAX_ERROS_PIN = 10;  // por 10 minutos

function doPost(e) {
  var resposta;
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    verificarPin_(req.pin);
    resposta = executar_(req);
  } catch (err) {
    resposta = { ok: false, erro: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(resposta))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, app: 'translux-recibos' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function executar_(req) {
  switch (req.acao) {
    case 'listar': return { ok: true, recibos: listar_() };
    case 'emitir': return comTrava_(function () { return { ok: true, recibo: emitir_(req.recibo) }; });
    case 'salvar': return comTrava_(function () { return { ok: true, recibo: salvar_(req.recibo) }; });
    case 'excluir': return comTrava_(function () { excluir_(req.numero); return { ok: true }; });
    case 'importar': return comTrava_(function () { return importar_(req.recibos || []); });
    default: throw new Error('Ação desconhecida');
  }
}

// ---------- Segurança ----------
function verificarPin_(pin) {
  var cache = CacheService.getScriptCache();
  var erros = Number(cache.get('erros_pin') || 0);
  if (erros >= MAX_ERROS_PIN) throw new Error('Muitas tentativas com PIN errado. Tente de novo em 10 minutos.');
  var certo = PropertiesService.getScriptProperties().getProperty('PIN');
  if (!certo) throw new Error('PIN não configurado na planilha (Propriedades do script > PIN).');
  if (String(pin || '') !== String(certo)) {
    cache.put('erros_pin', String(erros + 1), 600);
    throw new Error('PIN incorreto');
  }
}

function comTrava_(fn) {
  var trava = LockService.getScriptLock();
  trava.waitLock(20000);
  try { return fn(); } finally { trava.releaseLock(); }
}

// ---------- Planilha ----------
function aba_(nome, cabecalho) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(nome);
  if (!sh) {
    sh = ss.insertSheet(nome);
    if (cabecalho) {
      sh.getRange(1, 1, 1, cabecalho.length).setValues([cabecalho]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
  }
  return sh;
}
function abaRecibos_() { return aba_(ABA_RECIBOS, COLUNAS); }

function numeroInt_(numero) {
  return parseInt(String(numero).replace(/\D/g, ''), 10) || 0;
}
function formatarNumero_(n) {
  var s = String(n);
  while (s.length < 4) s = '0' + s;
  return '#' + s;
}

function linhas_() {
  var sh = abaRecibos_();
  var n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, COLUNAS.length).getValues();
}

function linhaParaRecibo_(l) {
  var data = l[1];
  if (data instanceof Date) data = Utilities.formatDate(data, 'America/Sao_Paulo', 'yyyy-MM-dd');
  var r = {
    numero: String(l[0]),
    data: String(data || ''),
    nomePagador: String(l[2] || ''),
    tipoDocumento: String(l[3] || 'CPF'),
    numeroDocumento: String(l[4] || ''),
    valorCentavos: Math.round(Number(l[5] || 0) * 100),
    valorExtenso: String(l[6] || ''),
    descricaoServico: String(l[7] || ''),
    cidade: String(l[8] || ''),
    nomeResponsavel: String(l[9] || ''),
    emitidoEm: l[10] instanceof Date ? l[10].getTime() : Number(l[10]) || 0,
    atualizadoEm: l[11] instanceof Date ? l[11].getTime() : Number(l[11]) || 0
  };
  if (l[12]) r.assinaturaId = String(l[12]);
  return r;
}

function reciboParaLinha_(r) {
  return [
    r.numero,
    r.data || '',
    r.nomePagador || '',
    r.tipoDocumento || 'CPF',
    r.numeroDocumento || '',
    (Number(r.valorCentavos) || 0) / 100,
    r.valorExtenso || '',
    r.descricaoServico || '',
    r.cidade || '',
    r.nomeResponsavel || '',
    new Date(r.emitidoEm || Date.now()),
    new Date(r.atualizadoEm || Date.now()),
    r.assinaturaId || ''
  ];
}

function formatarLinha_(sh, linha) {
  sh.getRange(linha, 1, 1, 2).setNumberFormat('@'); // número e data como texto
  sh.getRange(linha, 5).setNumberFormat('@');       // documento como texto (não perde zeros)
  sh.getRange(linha, 6).setNumberFormat('"R$" #,##0.00');
  sh.getRange(linha, 11, 1, 2).setNumberFormat('dd/MM/yyyy HH:mm');
}

// Formata antes de gravar para a planilha não converter número/data/documento.
function gravarNovaLinha_(sh, rec) {
  var linha = sh.getLastRow() + 1;
  formatarLinha_(sh, linha);
  sh.getRange(linha, 1, 1, COLUNAS.length).setValues([reciboParaLinha_(rec)]);
}

function acharLinha_(numero) {
  var dados = linhas_();
  for (var i = 0; i < dados.length; i++) {
    if (numeroInt_(dados[i][0]) === numeroInt_(numero)) return i + 2;
  }
  return -1;
}

// ---------- Assinaturas (imagens grandes, em pedaços) ----------
function hash_(texto) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, texto);
  return bytes.slice(0, 12).map(function (b) { return ((b + 256) % 256).toString(16).replace(/^(.)$/, '0$1'); }).join('');
}
function guardarAssinatura_(src) {
  if (!src) return '';
  var id = hash_(src);
  var sh = aba_(ABA_ASSINATURAS, ['ID', 'Imagem (em pedaços)']);
  var ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues() : [];
  for (var i = 0; i < ids.length; i++) if (ids[i][0] === id) return id;
  var linha = [id];
  for (var p = 0; p < src.length; p += TAM_PEDACO) linha.push(src.slice(p, p + TAM_PEDACO));
  sh.appendRow(linha);
  return id;
}
function assinaturas_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA_ASSINATURAS);
  var mapa = {};
  if (!sh || sh.getLastRow() < 2) return mapa;
  var dados = sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues();
  dados.forEach(function (l) { mapa[l[0]] = l.slice(1).join(''); });
  return mapa;
}

function prepararRecibo_(r) {
  var rec = {};
  for (var k in r) rec[k] = r[k];
  if (rec.assinaturaSrc) {
    rec.assinaturaId = guardarAssinatura_(rec.assinaturaSrc);
    delete rec.assinaturaSrc;
  }
  return rec;
}

// ---------- Ações ----------
function listar_() {
  var assin = null;
  return linhas_().filter(function (l) { return l[0]; }).map(function (l) {
    var r = linhaParaRecibo_(l);
    if (r.assinaturaId) {
      assin = assin || assinaturas_();
      if (assin[r.assinaturaId]) r.assinaturaSrc = assin[r.assinaturaId];
      delete r.assinaturaId;
    }
    return r;
  });
}

function proximoNumero_() {
  var props = PropertiesService.getScriptProperties();
  var ultimo = Number(props.getProperty('ULTIMO_NUMERO') || 0);
  linhas_().forEach(function (l) { ultimo = Math.max(ultimo, numeroInt_(l[0])); });
  return ultimo + 1;
}

function emitir_(r) {
  if (!r) throw new Error('Recibo vazio');
  var n = proximoNumero_();
  var rec = prepararRecibo_(r);
  rec.numero = formatarNumero_(n);
  rec.emitidoEm = Date.now();
  rec.atualizadoEm = rec.emitidoEm;
  gravarNovaLinha_(abaRecibos_(), rec);
  PropertiesService.getScriptProperties().setProperty('ULTIMO_NUMERO', String(n));
  if (r.assinaturaSrc) rec.assinaturaSrc = r.assinaturaSrc;
  delete rec.assinaturaId;
  return rec;
}

function salvar_(r) {
  if (!r || !r.numero) throw new Error('Recibo sem número');
  var linha = acharLinha_(r.numero);
  if (linha < 0) throw new Error('Recibo ' + r.numero + ' não existe mais na planilha');
  var sh = abaRecibos_();
  var atual = linhaParaRecibo_(sh.getRange(linha, 1, 1, COLUNAS.length).getValues()[0]);
  var rec = prepararRecibo_(r);
  rec.numero = atual.numero;
  rec.emitidoEm = atual.emitidoEm || Date.now();
  rec.atualizadoEm = Date.now();
  formatarLinha_(sh, linha);
  sh.getRange(linha, 1, 1, COLUNAS.length).setValues([reciboParaLinha_(rec)]);
  if (r.assinaturaSrc) rec.assinaturaSrc = r.assinaturaSrc;
  delete rec.assinaturaId;
  return rec;
}

function excluir_(numero) {
  var linha = acharLinha_(numero);
  if (linha > 0) abaRecibos_().deleteRow(linha);
}

// Envia recibos que já estavam guardados num celular. Mantém o número original
// quando ele está livre; se já existe outro recibo com esse número, avisa.
function importar_(lista) {
  var sh = abaRecibos_();
  var existentes = {};
  linhas_().forEach(function (l) { existentes[numeroInt_(l[0])] = true; });
  var importados = [], conflitos = [];
  var props = PropertiesService.getScriptProperties();
  var ultimo = Number(props.getProperty('ULTIMO_NUMERO') || 0);
  lista.forEach(function (r) {
    var n = numeroInt_(r && r.numero);
    if (!n) return;
    if (existentes[n]) { conflitos.push(r.numero); return; }
    var rec = prepararRecibo_(r);
    rec.numero = formatarNumero_(n);
    gravarNovaLinha_(sh, rec);
    existentes[n] = true;
    ultimo = Math.max(ultimo, n);
    importados.push(rec.numero);
  });
  props.setProperty('ULTIMO_NUMERO', String(ultimo));
  return { ok: true, importados: importados, conflitos: conflitos };
}

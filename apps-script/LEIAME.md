# Ligar o app de recibos a uma Planilha Google

Faça isso uma vez, na conta Google da Translux. Leva uns 5 minutos.

## 1. Criar a planilha e colar o script
1. Crie uma planilha nova em sheets.google.com (ex.: "Recibos Translux").
2. Menu **Extensões > Apps Script**.
3. Apague o que estiver no editor, cole todo o conteúdo de `apps-script/Codigo.gs` e salve (ícone de disquete).

## 2. Definir o PIN dos donos
1. No Apps Script, clique na engrenagem **Configurações do projeto**.
2. Em **Propriedades do script**, clique em **Adicionar propriedade do script**.
3. Propriedade: `PIN`. Valor: o PIN que os donos vão digitar no celular (ex.: 6 números). Salve.

Opcional: se os celulares já emitiram recibos até, por exemplo, o #0120, crie também `ULTIMO_NUMERO` = `120` para a numeração continuar dali.

## 3. Publicar
1. Botão azul **Implantar > Nova implantação**.
2. Tipo: **App da Web**.
3. Executar como: **Eu**. Quem pode acessar: **Qualquer pessoa**.
4. Clique em **Implantar** e autorize o acesso à planilha quando o Google pedir (em "app não verificado", use Avançado > Acessar).
5. Copie o **URL do app da Web** (termina em `/exec`).

"Qualquer pessoa" só quer dizer que o app consegue chamar o script; sem o PIN nada é lido nem gravado, e após 10 erros de PIN o script bloqueia novas tentativas por 10 minutos.

## 4. Conectar cada celular
No app, aba **Histórico > Planilha compartilhada**: cole o URL, digite o PIN e toque em **Conectar**. Os recibos que já estavam no celular são enviados para a planilha. Se dois celulares usaram o mesmo número para recibos diferentes, o app avisa antes: exporte o backup desse celular primeiro.

Para não precisar colar o URL em cada celular, ele pode ser fixado na constante `PLANILHA_URL` em `script.js`.

## Se mudar o script depois
Em **Implantar > Gerenciar implantações**, edite a implantação existente e escolha **Nova versão**. Assim o URL continua o mesmo.

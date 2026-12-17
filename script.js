(function () {
  'use strict';

  // ---------- Dados fixos da empresa (editar aqui) ----------
  const EMPRESA = {
    razaoSocial: 'TRANSLUX TRANSPORTE EXECUTIVO DE PASSAGEIROS LTDA',
    cnpj: '57.741.285/0001-39',
    telefone: '(19) 98248-6745'
  };
  const LOGO_DATA_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAvgAAAEsCAYAAAC2ZcdHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAACVDSURBVHhe7d090txGmiDgcbd71hyjqYg1yY51x12R2gvMCXQD3aCt8XkFGiPJG0NXWEPGdO/eoC/TG4mv8BGV9SaQf6gqks8T8Ua3vqoCEolE5otEVvGf/gkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASv77m//19o/fffjxj9+9//jHNx9++8ObD3//43cf/nETbz789hLf//TH7z788If/8f2f8m0BAAAPkBL0JaHPk/jG+MN3739PNweSfQBodJkxuxlcv6p48+G39Xj/8Kf//a83rz9DrDOY3334lM7Jf3vz/t/S7Of12fpy/eG793+5OeYs7p3IXer7phwz4l/+5cM/5/sble/jlHjz/U/5fmulNlucoR+PT+nGId9ncnMzUXEMz9APpDLk5ZrtzDZ+FK3Hl3/+lPj8lOj2tUfFTns9taw7+wW+Aqd2IM8SX0KCvx8pufmiZzKDYwri/cf8c2c6M/lJs8/5/kbl+zglOgb9ZUnNeYn9VaT9pBuJz/sOnhRUHMMz9AOtCXCPM9v4UbQeX/75U0KC/zl29gt8BU7tQJ4lvvwEfxufWgfOR0sJWXAcYZwx811yfvIz94bldvsnRMOgn87V5ebzdjuleKnzH/M2nLZ1uTZ/vCzNuf3sJi43FPG+K47hGfqBvA7OcH4bL0fr8eWfPyUk+J9jZ7/AV+DUDuRZYpPgJ2kmfFknnI79gQPgUKQvLH4hM/o1Cdsa29nZe0hJSFo+dNYM9Ozjef3S6oR2m475snTqh9ZkLJWj5bym97bsY0nAe4+xMnFJ18/LfpY+ML5ZmBAvbSt9yfj7n5b21lAPM6RztSyfOrGdL21h/YJ05/Gl8/EyGRA8lemMpd29tPHlpnI7gZD+e/b+dmP7JfLUDir779d2un5ZPd9ufXz62pZ+AjtaE/zUWS6DxWWgijqpS2d089mqCAbndXbvst0fatZzX2/zOsGPLB19b0KxidLgti37zEF2dgI52yUhvSl3Kc5Y2lJrKKncibMG1HRd9Kx7XxL7Qjut0XpOR55ktDz9eY2gD6n1cuM/pw0syWXQPz7a0pc2tpmd+HTWMb60s86ENt1MNZSr91qqiTPaQVu9vP84e//AF6A2wU+dVO3yidkJfqRpeUBFgr+qrY9S1CZOM5PJZ07y2wailzgrIa7VlVQeRO210+tldu92v3m0XMeR5Wa7YeZ+JLlfNd9QVPYhe3ra7TZSojhSz2drP49BNPSrI5r6+sH+41IvbRNIB1E7JrS41MnNvq72+93730fqAvjC1SS0rUnBPRL8VdVA3DgQjczitHbms5LJ1v3eQ80gFMd4UjiqOak8iNZrqEfNtTxahpZEa2aS23Q+GvuQkpF+YFYZznRZqnhb9voIf9XoLDVtb1ZCO6tfvsSP+fZHHZ+79x9nXXvAF+ooKegZpO+Z4CeHM1GtCf7ADE5Pot2UvBSi5zydrXZWOYpnOJaX33O/LVt/nH/jspeUpnadv79Fa9Iz+8lS9XXS0YdE7t0PPMJh37kT9172cTxhMPf6am3vpThj2eH+uD23HoAv1H5H0TcjcvcE/2g2ozHBP6qTvegd2EeS4U1MnykasZdsVsRTHEvVE6K2OPW49tpRb9tctZ7PM27S9o7vNTr6kMgj+oF7G1kmmG/rHg5uuqY/UZiV5M8s2/54J7kHLnYHsc6B8t4JfrI78H8BCX7SmkDlkT6fb/NRRme/n+VYqmeNG2KkjRzZK2/+3hatic4Zs5arw6S0sw/JPaofuKfDutyJfFv3sDe2nHFDmcy4yZ/5hLV0zu6xDBD4gpQGsZEOaa8TPoyBwbnU8X0pCf7uTUpl3PuxeUnNetmjGKnLmUZvvKI48zzl+1r2N5hwNy/laLzmWuzdxLzsu78P2XpUP3BPxT6zIvJt3UtejnuUp7n9RzGhXZbGCMk9cGNnEOt+pPioBL848DcmGzt1chgjA3ux/G3Rfd5m2X+E3BLP8bh5JAkqxZkDcljexmtgq+t8Duyvxu6s6kAfsvWofuCewrZSGfm27iUs88ntbVLfPHRjXyrDyGQc8BULB7HBzvJRCX4SDvyNxxPWSWWMDuz59ppjsP5mOFgn2xQjA+IsI+1hP865gQkToO8+fMrfV6t1ec4Sjddcq92bjkn7Hjnvo/3AvRTaSlXk27qXsMyTzvme0ux5U3SWMyXwpSeJPd+TA74B0SA2Ojg9MsEPB/7GTjWqk9oYrrtCJ14dg/U3w02ZRuIZjmegPRzGCccX3mAN7CfcXkWcPasY3synaLzeS0bO+2g/cC9hslwZ+bbuJTwvk875kZH62kTzF+1L+5XcA0U3neWEjvKRCX5yM/A3HtNNnTTE6MBe6sirY0L9jYhme0duWp7hy7Zhe0j/UuaMdbkvMXVZVam8+ftq9bbJ2T+TmQtv5lM0Xu8lYT1Wxmg/cC+95zZFvq17Cc/LQPtucfxTnXXR8mSydIN99vUFfOGCznI42Xh0gn+zVrFxwA/qpDpGB/aRAXeJCfU3Ikp6b85Hewy3yRFhe3jz/U+zBvsUM2fiSuXN31ert03eY23wzc38cqxt13tJWI+VMdoP3EvvuU2Rb+tewvMy0L5bjf5C2Et569poNGGSQnIPHMo7y/z1Ho9O8JOrRLOyM13lddISowN7lCC3xOj+R0SJ/PqPKw0eV/f68RnC9nBpp9Ex98TML93ulbfHSBJ41vcMVmFf03i9l4T1WBmPvA5bjJzbfFv3Ep6XgfbdI7yxbIyjJL3ct5x7TQEUhYNubdy5o46EA0hljA7s+fZao+XR72zRoLeWpzQTVRsPPa6oPWza6eixbWLKjcxReVuNJIGX+DTr5iVyc/Mowa82cm7zbd1LeF4G2nePvS+9tkTpuig/HZTcAw8kwe9T7tTr4pHr1cOybxKt8PWWeGC7CNtDVp7o5qYrJhxnTXlbhNtrjEsydMpSq5sbLAl+NQl+v6Fx7nPc3NQvNw/5Tevkp3wAXYY6vgd01LlwAKmMkYF9qN42y2EeIaqz/BH0SBL8yJuX6NiidhoNyj2R11ur2vLWmvLzgGu8+fDbyDUSubl5lOBXk+CPCcvSHlc3vlE/KbkHnsJQovqgjnprpNMeGdhLv5ZQG49cxhI9rs7fU15TWhejiW+vsD0E7fQm0RyIkS/d1pa31uh5i+LSXn58ZJs9EtZjZYz0A/ckwR8348Z+Td7DYxvsDwCmkeD3iZLk2njo7H3wqxKl8gwNhpNmZluF7aHQTmclwyO/QNNS3lojbfMoUptIN2+9x3uWsB4rY6QfuCcJ/rhJ1/ynm6Vml5DcA09Dgt+u1LnXxEgyOEOUJJRmZkeOc2+7Zwrbw047HT3G1+i8oWktb43Rp0sNsSQ6j2zPq7AeK6O3H7i36NqtjXxb9xKel8H2PWrqMrZNPOqpJUBIgt9mdGnHI2d4wn9saCcxHT3W0pOBM4Xt4aCdzkqIe463p7xHwvN8fjw02Q/rsTJ6+oFHkODPM1KXUUjugacjwa9X+sWEmkgz949M7pMokT0amKIvkbVEvr2zhe2hop3OGvCP6jPXW94jo+dtMJZkPy/TmcJ6rIzWfuBRRtpovq17Cc/LhPY9au5NsJ/DBJ6QBL9OGhB6k/s0MD9qZnPrplwVA//oQPgUiV5FO11u3iatXW+5kest75HRpy+zIt1U3mOpVliPldHSDzySBH+u6PtIHXHz05kAT0GCv29JlDr3kRLGeye4JdFa89olJSOJxd4SoDOE56qynU76At4StTd0I+U9Ep3zx8X7j7V10iOsx8qo6Qeewch1mG/rXsLzMql9z5AS9JvyNcaZ7RqgmwT/2jKT+1In6YtYXZ3/MhP85vufnqnjj54+1M6sjiaKtfuZIWwPDe109FjXSPWdbzsyWt4jD16qE8WPeRlnCOuxMqJ+4BlJ8Oeb9KTLLD7wfL7lBP+ESDcEp/wLoCPCmenGmfWbzzdE7ZOCGcL20NhOo+8q9MXx2twZ5T3yhEn+p9k3v2E9VoYE/zzheZncvkdNWqrzdP0+8I2T4I9HSghnJywzRQle69Kh0aQ3395ZwvbQ0U5HkqltHNXzrPIeCffzwJj9r32OHJ8E/zzheTmhfY/qfVq7jZntGWCYBH88Hv3b9ntKj6Dz9x35Ur5sG7aHjnZ6ry/dzipvjXStzzqmGTEzyQ/rsTIk+OcJz8tJ7XtEqZ9sDEt1gOchwZ8WT9m5R/+oS++SmZEEo3VJUK+wPXS203BpU2eUEtmZ5a0V7vNRMaldjByTBP884Xk5uX33CsvaHpbqAM/hW07w14F9WiL3BPWRi2Zse7/0OvoF1N79tgjbw8B5mbQ+tzhbPbu8tVJZ0vmMvnx995hwvGE9VoYE/zzheZlwvmebNgbcqZ8DOCTBv2xnViL3RMlCeEyDM6Y322uI3icHLcL2MNhOw212xe2XbsNtD5a3VUpuRr9jMRqjSVFYj5XxTNfsHgn+OSYtz/kcg30swBQS/Dnb2kY0U/sI0RfHRtfCjyaC+fZmC8/hhHYa1WVnXP1M5Fnl7fVyU3j7peyzY/TmL6zHysj7gWclwZ9v+a7NOU+xTvk5WIBqEvxsezMSuSeYwRn9UuxZMXqDcSRsDxPa6cxE4OrJ0UnlneHeyX6+/xZhPVZG1A88Iwn+fFGdput8dCJj2c7gUymAIRL8a7MSudEZyVEzBqhT4uSbn7A9TGqnZ6zTPbO8M63JfvSdjonR/QXFsB4rI+oHnlGUjNZGvq17Cc/Lk7Tv6OZ1/a7MlF/ROrmvA9glwb81MZHrTlhGBWV5mtj72chRYXuY2E7D7zV0xJpInF3eM1zqYPxJVx4Dxx3WY2WU+oFnI8GfJ/p1sRTbvmlobFzjCY4V+EYNdWJP0HmFA0hl7A3ssxK5M5PZktFfuzk/br9sOkvYHia303AfXfH+Y7itjvIG1/Hpa4BfloHdzoJ2x8CMZ1iPlbHXDzwTCf4cpf4x6qtnPAmNtgtwuiAxqI8Hd9RJOIBUxtHAPqNzL/084pmiJUZHx9qqNANWG2fVSdgeTmins2aww2UAHeXNr+O03fw9Z7n8Cs9Nm2uNkTKH570yZl8bZ5Hgjys9nS19N2jGUp1HjAEAN4lBUzywo16FA0hl1AzsMxKXM2esc9EANpI4lYz+tFxpQB0VtocT2ums72qE0VHewnV8tyViL+1hfDY/326t8LxXRk0/MFN+7dTuX4I/JuobUxx9X6pwbTXF0T4AphvqvB7UUW+FA0hl1Ays+WA8EKcvmUjCJOuk8xTuqzJScpxvb4awPZx0/Kf9UlFHecPreGDJS6/RJxv59mqF570yavqBmfKy1u5/5Inio2aQ82NdoqN9j9qZia/6F8hH6n6N2vMMMEWYGNTGAzrqXDiAVEZthztUR5s4ey1m6WbkrJ9rK82I1UZt/bcI28OJ7XRW27iKjvKWynFGHe/ZSaSqIt9erfC8V8Y96yi6RvP3lHwpx7gVTQKc9fSupPS0rWXpzGi7XqN2fwDDSolBVXQkIrPda9Ab2c82zuzgC+viq2aoekUDZ33MX7oUnqeT22mh3vujo7zF6/gBs/ilLzHWRL6tWuF5r4yWfmBUVM78PSUj9XrPY9yKlhXduyxRGZZyNE58FK+xtji1PwZ4NdRpdSQis0UDZm20DjRjyexlnyctTUmiGaazZ8tGko4Us294wvZwh3YazVR2R0d5D67ju63FT6JZ6qoYuBkJz3tltPYDvUr1kr+vZPCJ2V2WCOaCclQf7wyl67L3nI8uQbvEQ84F8I05SAz2oyMRme2eA/usNddnfOGq9LOe+fvOkO+zMaYOdnF7mP+kIFdaBtAVndfVzXYuccaXrI/01UX/eYrPe1209gO9SmXM37cn/2xtnNHnHIn6yzMnOHKl+h7pc0o3aa3R+vQAoJkEv83ojPUas2fW45ml/oSpxcgX0GYnn+GM3cDMcIsooemKzuvqZjsTttmrtCxiL0auiXv3A61KbaM14Q3bd0W07meGqK+8141GtO+XGO8TS5MpLfGI8wF8YyT47eJkuj1mfem2lDzca2nGzv5rY1o5o8TynoPp0PW0Rud1dbOdLGa1txrReTiKkeVaj+gHWhT7jMabz5HkcqR+e0THfI+Z61IdtXyp9khP+76JzuscoMpQQvIEHdQjBvZpj2nffPj7jAGnNIOev+9M0WBeHY1Jzp7SwJu/70zDX7rtvK5utpPFzATnSPR9kP0Ym1l9RD9Qa7eP7Wj77XX7EiNPSFqFN/0dx9pq73sKM29ww+PriLPbHvAN2x18jqIzEZnpUQN7aZaoOQYHvfLNxljC1Gq0PmbN7OXbXWPm4F6jdynFEp3X1c12wji/XZTbZDlGrsXkUf3AkcOfV+y4/svLTw6iY1+9ovZ/Zj0nu0l35zW1Z6TNrTFrkgfghgS/X2nmvD36k66d4+/+Ilmv3UTmMPrrYLU3e3evtb+roS/ddl5XN9spxNl10Z6Ajp/7nevgODrru0aU6G6j91z0XmujfV6NMNE++eZi73qb/T2fVc+NbBT3fLIGfENGZl57B6eZhgb2wbXfh7NzbdGckO8mtHcYyHOD52J4Fn9v/4+YKetOADoTzpvt7MSZyzVKy6RKMXrek71zfxzjNxiRqhudznPdOzFzj2QySrRnnOOSveR+2feJfeFYu9vGOW0Q+IaNzELf88uLJUNrvyd0qr0DbRQtSdcjB7WScOauJQZm+WqS6UfckO7dhBWjM+m72c5RdO5nT8f3D4Zusldj/cD8L6BWJfcpBs5Bf3I53u+VRE8sWvq1Vun62u0HT5q9X9X0O/Xx/uPsdgh8o2Z0Tmd23ke6kqcsZqzNHrlJyqOmPlMivTeoXeIh/2JiUI7GaB/kjm52rmIgoepVnewNlvFmO1XRXt8lzddj53HmmvcbxKyZ7aVPbUm8B+sgSqjrYn6SH5XlzJvqqutqYNKg1s0+ByK1wzOfdgDfgMoksTLef5yRKLdIM9Qzl8eMDO5LgjmvLMugWCpPywzpMljcaSZ/WerVuDSjFKkua8qd6qhqkA+2n+rxngNplPwUozPp672ea+t7T/uTrDkJ5uR+YLn2UltO2y1dg6tl3y/H/cMlqW9+ilBzQ3+kqW1t482H32ZcA+WxZM45zi113tbXTHlKFGnpj5vizfc/zTg3wFdsST4/D0Q/LgNRW+dYHZeB9tPSOaV9TuqgtuVPA3A8mEyJ17IfDe659gSnJpaB+8eXJPb9x95E5uVzL9tK5Ry9GUvbWMp0YltKsZR705aWWAb3vmQqiuUm6JLUtZ7zVtXttjPBHz8X7z+2XrOXpydNT7B6k9plOcbl/J/cD9wt0vHkx9mj6alBHp3J5MuSvMLNRWcbjqxj2KX/7zrny03s5uYt38eRm3F0oD9uieV4J4+nwFdgqNOfFQMd/TlJc320DgStic6jIy//kUefj3tEfswzLcs3gn3eROc1U0rwX85bIRELYi+p2CZbrTdZabs9N5dfc7tr7WP2LOdrIOncnvfoPG1vsA8S7Wkz5qU2PSNq6z7/3KMjLx/wDZLgj0XtALCqTuCeJPLyH3n0+bhH5Mc8W9V68c5rJkqGtonaMuP6qD6h85iSr7ndtfYxR5q/AzA15n2fYxW16VlRW/f55x4defmAb9DjOvpNfMEDe+0AsDXys6P3jrzsRx59Pu4R+TGf4fB7A53XTJ4MRbOwyet3F05MnlKsS6xGk76vud3lT0hmWRP9kRn9+mhf2lXrzDZa27/nn3t05OUDALjyso46fTdnZiK1LAeatkyDMZefkpz6nYXLtu76RXUAABq9rq9fnvy9/7j8ysreDHC6KVji+5/SE4HSEwOeR3SOD2/uXl5ffoDgHl9GBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABvzXr+9++NvP7/5dCCGEEPeLNP7mYzLAFEtH88u7fwghhBDijvHzu3/Px2SAKST4QgghxANCgg+cRYIvhBBCPCAk+MBZrMEXQggh7h/W4AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwOqvv7z77W+/vPvHSKRtdGzr97/9/PbjX//jz/+al6nW335++/e0jfzvub/+8vanYP//+L//8fbH/L2rVK78/Xnkn/k///k///myr9+370v18tdf3/3lv35998Py35tjbqmz9N5U5rSf6z3H0vvS+2/2cam3mrq/+ex+7J7Txm2F0dnWwm3UmLWfmu1cvz9us2u0bLcUNfVQbEMvsZzvv/3857cv23v70/q54L3Zvj+/Nzk63uUaisvQFOsx53+PoqZM22OoOY78/UmxjhuuUwC4cjWo/Pz24zZ53A5W2wE5vWcZ2IOBLg32KZktDWrps//167t/ywaywyQ9tyYVKWoS3pRc3wygy77//DZ/7+r//frnPy1lTQPt58/8nraV73NN3tfXs79fJ/zZgH1UZ8ux/vzu0+cyp4G/XO4kJQyv+/vl7U/pWNbXtnWx/O/Bto7KV3tOZ7e15SZsWy87CdT19m8Tsz2z9rPUY5AApnO1PT+rNfHbbi9vO8ms8uWu9p3O/6adRNdTft5u2sQv7/6R/hYdaxLVz/Lfl/3Obj/LtZnVW/rvbR2H1++mTJH02rbuUqTjzvuMZOZ1CgCvXgfNMCGLB83VOnBGicJ2cMtfS7YJemn7e7aDdho889dL8kQ1Dd75e3JLknB5f5Sc1NxsbJOTKElLtuXKX0vyZKS0r23d7CUFV8lFoUxbx+XbP6ePamur9dxH26gxaz954ru9Icyl9ra3ra1Z5Utq29B18nx73rbHure/rc1nrq7Ne7Sf6Dq43CS83uTX9jdrmUrnt7aOW69TAHgdNKNk8WjQXBPfo0Ezf22Vz0rnr+/Zbj9PBPasCdM2UsKTvy/3MoMWl3Ev8Vht91sapI/qLC97tMRoewNT2s/W9TkoJxnJUfmSvXP6yLaWrIlatI0aM/eT3awV2+/yvp/f/j2qs9ys8rW0oW3yG5235enC63mN95f7fFMT3yBGdTGr/ZSON3+Skr8euZQ3PLctdZy0XKcAsAxC0YCYHA2aSfp7NOBtB838tdV2+3vvywXLZsKZ9ZKXQfJ6NvxokH2pp9vjTI7qaPU6c1rYV01dbI87L882mdq72di6umko3MCsasq3d04f2dZW61rn/O81Zu5n+1QoRXizdjmfpfaSm1G+noR8nXGPzlvP9pJoe/doP6W6zm+uj/qb9fxGs/1nX6cAsKtm0CzZDob5a6u9ZHDPsk52WRP8OUmvmYVfrceT7z+aGVyVEvwsUQtn61brEpZSElFTF6kMr8eclSdbRhAuC4hs6zFKSFZ15es7p2e3tRlm7ydfp71tf59n2evrYkb5tu2rtg19nh2/LevMBH/PrPZTujaT7XUS3ZBtrTc9UZ9y9nUKALtmDZr5a6ur9fCVs1LrTFb6380XW6s/n2yPZ5vQpAE0f++qlOAn22M9GniXpK2QRFTVWaG8+fr360/tyxLN4k1KzfZ7zmlydlub4Yz9XJ/Pz7O5qR5L7a1ktHwjbWi56Q7O29eU4F99d+KgbS/nNZidH6nj2usUAHbNGjTz11bZTNZuYry6DHKvg9t2P7WzYdvjyR+9l2bmDhL8q1/ZKG3jSFWdFfZzfa7icpZcLRkozDomVeXrOKfJmW0tba+1TiJn7Cdvf+lcrDeuR8tAcqPlG2lDJV9Tgp8vqyqthX89p8HrI3Vce50CwK5Zg2b+WnL9CxK3M10lKYG8SmyvZ4yrtpMfz9WTgOLAXE7wbz6/1tmv7/7SkqQd1dneAL+dCS6VsyRPXEpJzlH5es9pcmpb++Xd7611EjlrP1czs5cbpNqb1a3R8m3bUOv5K/maEvzk6leDCssCl7IUZvjvcZ0CwK5Zg+b271e/n/3z27+3zPKuj7e3iW0+A1ozqxUdz9Gvmuwl+En+04fbWD5bMRhvP5O/dhncX58U5AngdeLQdq6S7b5LTyBK5Rs5p6sz2tplHXvx5xFbnbmfkcRvNVq+0TYU+doS/JplgfkkxNZoHW/LWtoHAOyaNWhG0TM4LUlKsE4+S3wPk8voeNYvNZaO9yjBT9INyHYAzyO9tjejv33v+rdUrktSUUzuk+3redlrXJcz/nx+PHn0nNPVmW3tZZv7565Gvs0oeveTr82OniIdycsSxV75RttQ5GtL8JO9L8mux1uaaBit46uydnweAKYNmuvf8qUIpUGwJBpQk2z2/Gb2PVc6nnwJzHawr0nwV+lze4l+6bjz912V5Zd3v6X6K332HjOD2/esfxs9p6vZbS1JZVm3W3vu9py5n+wLlCkO23FutHyjbSjyNSb4e8sCXyYhysubRut4W9bSdQoAu2YNmld/v/6HkIoDYW5N4vO/J5flK6/725slT/aOZ3vM24S1JcFfLbOy23XpB8ddqrMaVzcUwVOOPXn9lZKcUvl6z+nWGW1tdbT2vNZZ+9n+fOrIDO9o+a6Sz8L68lZfY4KfP21Z+4j1OoomIVb3uE4BYNesQXP793yQ2hsMt64GxoM4Sk6W9+wczzbJWgfhngR/lScEKfL3JEev77k+V23lzJ9clG6QSuXrPadbZ7S1Vdpea51EztjPpe5+X9tsfi5aluqMlu/qX1fdeV+LrzHBT6JlgcskRGFd/uoe1ykA7Jo1aOav5QPV0bKOvZ+dW9V8+W11dDz5F3fTwF1K8Je/H9xQJDXHvFdnR/KbiPz1PdnykOLSkL3t1xzfnrPa2kxn7OfyhOf3bX1dLQHZOR+50fLlvwbVeg4jX2uCf7007WUSYHujVnKP6xQAds0aNPPXkut1rPuPqpdyHCTtyd6X37ZqjufmV3GWf1X0NkFZnixUlC3ZzvrlryVHdXak9vhztf9C5lH5Ws5p7sy2llufONQmc6vZ+3lNqLMb1/yJSG19zChf1oaKbSG3PonIbwpGEvyW/c9qP6VzlQsmAar/7YKzr1MA2DVr0MxfS5aEYDPQ7X1hbEmuD2bGkr0vv23VHk/205lhgrLus2bAXW4GdurkqM6OXM2i7xz/Vpao7M4KHpWv5ZzmzmxrufXmrTaZW83cz1rvpWPNbzCrEscJ5bvab+WNa5KOI7o+rtpX5fbWWe6aY17Naj/RuSrZXs8v+709/sjZ1ykA7Jo1aOavrfIlAdGAXprljOSPv/PZxFXtwHo7k3o7gL/WUcUvyKwz+KW6rKmzI9sv9dYkK9dfkN2v45ry1ZzTyNltbWu9Ccn/fmTmfpa2cNBmtjdLUdvLzSrfNnGtORevNyuF9na1vcJ7tlIbrjnerVntp6Z8q/wmrOYmf3XmdQoAu64GzYoZ9K3twLefxFz/A1P5e9fkYPu3PdtlMNFA//mGYT+5Wh0tMdjWUVT+1ebmo/yeyjo7cvXLPTvJwFXZd963qi3f0TmNzGprRzcU2/3krx2ZtZ/1/BwlhHkCGbXnrVnlW5fbrK/vPYlZ37t3LPns8157WI/5qPy5We2nJtle5RMAe8cVOes6BYBQGlzzmdhl8EsDzcEAkz5785vey29Dx5/LBv8l8V72vfzE5OdEcVkKU9hGkgbXl899nvVcy5xei8qVEvaUUBwNzOsynIoEfy3/6zYv5XpZCvHLu9+ifUVlS3XWmuRsbbeXyrjdVqqn9cZp+d+dek1K5St9rnRO8/clI20tvZ59IbVYb9Ex5O8pmbWfmzZ9aZvXW3iR/n7TtgqfmVW+rWX/2a/qbM9h2s7LOar7l4svN7gvNw3ZNZIsN9KXLxwfnfetkfYT1cXlZuWHvI5LXpP0iieCkZnXKQAUbR+nlyJKdJOaz+afSYJBdjfyz1+tae2MfJu5NPBHx70mOUvC8+u7v4R18PO7T6UkKHx/Y9lKUpKS6jbYR1oe8rFmtjL47E3kn0lK53T7npptR3We1Hz2KPJtRmbtZ287+THuvTf/TM17j2K779zarrcz+inSftM5rk2EV8vNbrrJ2d6Ip/+/c42U1Bx7Xrer/H1R1Fwf681FzXtLZlynAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHCK/w9lnOF4idHk+QAAAABJRU5ErkJggg==';
  // Para trocar a logo oficial: converta o novo PNG para base64 e substitua a constante acima.
  // (assets/logo-translux.png fica só como referência do arquivo original)
  const ASSINATURA_PADRAO_DATA_URI = 'data:image/png;base64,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';

  const CIDADE_PADRAO = 'Indaiatuba';

  // Endereço do App da Web do Google Apps Script ligado à planilha de recibos
  // (veja apps-script/LEIAME.md). Vazio = cada aparelho pede o endereço na aba Histórico.
  const PLANILHA_URL = 'https://script.google.com/macros/s/AKfycbwnhMoRsL9gDU-cqqH2W9Z4GslAqcpZu3FeWp5y0_p5orAYC-Adv-17GiQewLebSwVt/exec';

  const LS = {
    counter: 'translux_recibo_contador',
    signature: 'translux_assinatura',
    history: 'translux_historico',
    planilhaUrl: 'translux_planilha_url',
    pin: 'translux_pin'
  };

  // ---------- Número por extenso (PT-BR) ----------
  const UNIDADES = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
  const DEZ_A_DEZENOVE = ['dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
  const DEZENAS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
  const CENTENAS = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  function grupo999(n) {
    if (n === 0) return '';
    if (n === 100) return 'cem';
    const c = Math.floor(n / 100);
    const r = n % 100;
    const partes = [];
    if (c > 0) partes.push(CENTENAS[c]);
    if (r > 0) {
      if (r < 10) partes.push(UNIDADES[r]);
      else if (r < 20) partes.push(DEZ_A_DEZENOVE[r - 10]);
      else {
        const d = Math.floor(r / 10);
        const u = r % 10;
        partes.push(u > 0 ? DEZENAS[d] + ' e ' + UNIDADES[u] : DEZENAS[d]);
      }
    }
    return partes.join(' e ');
  }

  function extensoInteiro(n) {
    if (n === 0) return 'zero';
    const ESCALAS = [
      { valor: 1000000000, singular: 'bilhão', plural: 'bilhões' },
      { valor: 1000000, singular: 'milhão', plural: 'milhões' },
      { valor: 1000, singular: 'mil', plural: 'mil' }
    ];
    let resto = n;
    const blocos = [];
    for (const escala of ESCALAS) {
      if (resto >= escala.valor) {
        const qtd = Math.floor(resto / escala.valor);
        resto = resto % escala.valor;
        if (escala.valor === 1000) {
          blocos.push(qtd === 1 ? 'mil' : grupo999(qtd) + ' mil');
        } else {
          blocos.push(grupo999(qtd) + ' ' + (qtd === 1 ? escala.singular : escala.plural));
        }
      }
    }
    if (resto > 0 || blocos.length === 0) blocos.push(grupo999(resto));

    if (blocos.length === 1) return blocos[0];
    const last = blocos[blocos.length - 1];
    const rest = blocos.slice(0, -1);
    const usarE = resto === 0 || resto < 100;
    return usarE ? rest.join(', ') + ' e ' + last : blocos.join(', ');
  }

  function valorPorExtenso(totalCentavos) {
    const reais = Math.floor(totalCentavos / 100);
    const centavos = totalCentavos % 100;
    const partes = [];
    if (reais > 0 || centavos === 0) {
      partes.push(extensoInteiro(reais) + ' ' + (reais === 1 ? 'real' : 'reais'));
    }
    if (centavos > 0) {
      partes.push(extensoInteiro(centavos) + ' ' + (centavos === 1 ? 'centavo' : 'centavos'));
    }
    return capitalizar(partes.join(' e '));
  }

  function capitalizar(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function dataPorExtenso(isoDate) {
    if (!isoDate) return '—';
    const [ano, mes, dia] = isoDate.split('-').map(Number);
    return String(dia).padStart(2, '0') + ' de ' + MESES[mes - 1] + ' de ' + ano;
  }

  function todayISO() {
    const d = new Date();
    const tz = d.getTimezoneOffset();
    const local = new Date(d.getTime() - tz * 60000);
    return local.toISOString().slice(0, 10);
  }

  function formatarCentavos(centavos) {
    return (centavos / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatarMoeda(centavos) {
    return 'R$ ' + formatarCentavos(centavos);
  }

  function clausulaDocumento(tipo, numero) {
    if (!numero) return '';
    return ', portador do ' + tipo + ' nº ' + numero;
  }

  // ---------- Armazenamento dos recibos (IndexedDB, no aparelho) ----------
  // Toda leitura/escrita de recibos passa por este objeto. Para trocar por um
  // armazenamento na nuvem no futuro, basta reimplementar estes métodos.
  const Store = (function () {
    const DB_NAME = 'translux-recibos';
    const STORE = 'recibos';
    let dbPromise = null;

    function abrir() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve, reject) => {
        if (!('indexedDB' in window)) { reject(new Error('IndexedDB indisponível')); return; }
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'numero' });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      return dbPromise;
    }

    function tx(modo, fn) {
      return abrir().then((db) => new Promise((resolve, reject) => {
        const t = db.transaction(STORE, modo);
        const os = t.objectStore(STORE);
        let resultado;
        const r = fn(os);
        if (r) r.onsuccess = () => { resultado = r.result; };
        t.oncomplete = () => resolve(resultado);
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      }));
    }

    return {
      listar: () => tx('readonly', (os) => os.getAll()).then((lista) => lista || []),
      salvar: (recibo) => tx('readwrite', (os) => os.put(recibo)),
      salvarVarios: (lista) => tx('readwrite', (os) => { lista.forEach((r) => os.put(r)); }),
      excluir: (numero) => tx('readwrite', (os) => os.delete(numero)),
      substituirTudo: (lista) => tx('readwrite', (os) => { os.clear(); lista.forEach((r) => os.put(r)); })
    };
  })();

  // ---------- Planilha Google (fonte oficial quando conectada) ----------
  const Nuvem = {
    url: () => (localStorage.getItem(LS.planilhaUrl) || PLANILHA_URL).trim(),
    pin: () => localStorage.getItem(LS.pin) || '',
    ativa() { return Boolean(this.url() && this.pin()); },
    async chamar(acao, dados, cred) {
      const url = cred ? cred.url : this.url();
      const pin = cred ? cred.pin : this.pin();
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 30000) : null;
      let resp;
      try {
        // corpo text/plain para o Apps Script aceitar sem pré-verificação de CORS
        resp = await fetch(url, {
          method: 'POST',
          body: JSON.stringify(Object.assign({ pin: pin, acao: acao }, dados || {})),
          signal: ctrl ? ctrl.signal : undefined
        });
      } catch (e) {
        throw new Error('Sem conexão com a planilha. Verifique a internet e tente de novo.');
      } finally {
        if (timer) clearTimeout(timer);
      }
      let json;
      try { json = await resp.json(); } catch (e) {
        throw new Error('A planilha não respondeu como esperado. Confira o endereço do script.');
      }
      if (!json.ok) throw new Error(json.erro || 'Erro na planilha');
      return json;
    }
  };

  // ---------- Referências DOM ----------
  const $ = (id) => document.getElementById(id);
  const el = {
    nomePagador: $('nomePagador'),
    tipoDocumento: $('tipoDocumento'),
    numeroDocumento: $('numeroDocumento'),
    valor: $('valor'),
    valorExtenso: $('valorExtenso'),
    btnRecalcExtenso: $('btnRecalcExtenso'),
    descricaoServico: $('descricaoServico'),
    cidade: $('cidade'),
    dataRecibo: $('dataRecibo'),
    nomeResponsavel: $('nomeResponsavel'),
    numeroReciboDisplay: $('numeroReciboDisplay'),
    editBanner: $('editBanner'),
    editBannerNumero: $('editBannerNumero'),
    assinaturaPreviewImg: $('assinaturaPreviewImg'),
    inputAssinatura: $('inputAssinatura'),
    btnTrocarAssinatura: $('btnTrocarAssinatura'),
    signatureDropzone: $('signatureDropzone'),
    btnPdf: $('btnPdf'),
    btnNovo: $('btnNovo'),
    viewEmitir: $('viewEmitir'),
    viewHistorico: $('viewHistorico'),
    tabs: document.querySelectorAll('.tab'),
    histCount: $('histCount'),
    histBusca: $('histBusca'),
    historyList: $('historyList'),
    historyEmpty: $('historyEmpty'),
    historyResumo: $('historyResumo'),
    btnExportar: $('btnExportar'),
    btnImportar: $('btnImportar'),
    inputImportar: $('inputImportar'),
    storageAviso: $('storageAviso'),
    numeroHint: $('numeroHint'),
    backupTexto: $('backupTexto'),
    nuvemStatus: $('nuvemStatus'),
    nuvemForm: $('nuvemForm'),
    nuvemCampoUrl: $('nuvemCampoUrl'),
    nuvemUrl: $('nuvemUrl'),
    nuvemPin: $('nuvemPin'),
    btnConectar: $('btnConectar'),
    btnDesconectar: $('btnDesconectar'),
    btnAtualizar: $('btnAtualizar'),
    sheet: $('reciboSheet'),
    sheetNumero: $('sheetNumero'),
    sheetValor: $('sheetValor'),
    sheetNome: $('sheetNome'),
    sheetDoc: $('sheetDoc'),
    sheetDescricao: $('sheetDescricao'),
    sheetData: $('sheetData'),
    sheetResponsavel: $('sheetResponsavel'),
    sheetPdf: $('sheetPdf'),
    sheetEditar: $('sheetEditar'),
    sheetDuplicar: $('sheetDuplicar'),
    sheetExcluir: $('sheetExcluir'),
    sheetFechar: $('sheetFechar'),
    toast: $('toast'),
    pvNumero: $('pvNumero'),
    pvValor: $('pvValor'),
    pvNome: $('pvNome'),
    pvDocumento: $('pvDocumento'),
    pvExtenso: $('pvExtenso'),
    pvDescricao: $('pvDescricao'),
    pvCidade: $('pvCidade'),
    pvData: $('pvData'),
    pvAssinaturaImg: $('pvAssinaturaImg'),
    pvResponsavel: $('pvResponsavel'),
    pvRazaoSocial: $('pvRazaoSocial'),
    pvRodapeInfo: $('pvRodapeInfo')
  };

  let valorCentavos = 0;
  let extensoAutoValue = '';
  let historico = [];          // cache em memória, mais novo primeiro
  let numeroEmEdicao = null;   // número (int) do recibo já emitido que está aberto no formulário
  let alterado = false;        // formulário tem mudanças ainda não salvas
  let reciboAberto = null;     // recibo mostrado na folha de detalhes

  // ---------- Numeração ----------
  function numeroInt(numero) {
    return parseInt(String(numero).replace(/\D/g, ''), 10) || 0;
  }
  function formatarNumero(n) {
    return '#' + String(n).padStart(4, '0');
  }
  function maiorNumeroEmitido() {
    return historico.reduce((max, r) => Math.max(max, numeroInt(r.numero)), 0);
  }
  // Próximo número livre: nunca repete um número que já está no histórico.
  function proximoNumero() {
    // Com a planilha, o número oficial é dado por ela na hora de emitir; aqui é só uma prévia.
    if (Nuvem.ativa()) return maiorNumeroEmitido() + 1;
    const v = parseInt(localStorage.getItem(LS.counter) || '1', 10) || 1;
    return Math.max(v, maiorNumeroEmitido() + 1);
  }
  function definirContador(n) {
    localStorage.setItem(LS.counter, String(n));
  }
  function numeroAtual() {
    return numeroEmEdicao != null ? numeroEmEdicao : proximoNumero();
  }

  // ---------- Assinatura ----------
  function getAssinaturaSrc() {
    return localStorage.getItem(LS.signature) || ASSINATURA_PADRAO_DATA_URI;
  }
  function aplicarAssinatura(src) {
    el.assinaturaPreviewImg.src = src;
    el.pvAssinaturaImg.src = src;
  }
  function carregarAssinaturaDeArquivo(file) {
    if (!file || !/^image\/(png|jpeg)$/.test(file.type)) {
      alert('Envie uma imagem PNG ou JPEG para a assinatura.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        localStorage.setItem(LS.signature, e.target.result);
      } catch (err) {
        alert('Imagem grande demais para guardar. Tente uma imagem menor.');
        return;
      }
      aplicarAssinatura(e.target.result);
      marcarAlterado();
    };
    reader.readAsDataURL(file);
  }

  // ---------- Utilidades ----------
  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = String(s == null ? '' : s);
    return d.innerHTML;
  }
  function normalizar(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
  function dataCurta(iso) {
    if (!iso) return '—';
    const [a, m, d] = iso.split('-');
    return d + '/' + m + '/' + a;
  }
  let toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('is-visible'), 2600);
  }

  // ---------- Coleta / montagem ----------
  function coletarFormulario() {
    return {
      nomePagador: el.nomePagador.value.trim(),
      tipoDocumento: el.tipoDocumento.value,
      numeroDocumento: el.numeroDocumento.value.trim(),
      valorCentavos: valorCentavos,
      valorExtenso: el.valorExtenso.value.trim(),
      descricaoServico: el.descricaoServico.value.trim(),
      cidade: el.cidade.value.trim() || CIDADE_PADRAO,
      data: el.dataRecibo.value,
      nomeResponsavel: el.nomeResponsavel.value.trim()
    };
  }

  // ---------- Preview (usado tanto pelo formulário quanto pelo histórico) ----------
  function renderRecibo(d, numero, assinaturaSrc) {
    el.pvNumero.textContent = String(numero).padStart(4, '0');
    el.pvValor.textContent = formatarMoeda(d.valorCentavos);
    el.pvNome.textContent = d.nomePagador || '_____________________';
    el.pvDocumento.textContent = clausulaDocumento(d.tipoDocumento, d.numeroDocumento);
    el.pvExtenso.textContent = d.valorExtenso || '_____________________';
    el.pvDescricao.textContent = d.descricaoServico || '_____________________';
    el.pvCidade.textContent = d.cidade;
    el.pvData.textContent = dataPorExtenso(d.data);
    el.pvResponsavel.textContent = d.nomeResponsavel || 'Nome do responsável';
    el.pvAssinaturaImg.src = assinaturaSrc;
  }

  function atualizarPreview() {
    const n = numeroAtual();
    renderRecibo(coletarFormulario(), n, getAssinaturaSrc());
    el.numeroReciboDisplay.textContent = formatarNumero(n);
    const editando = numeroEmEdicao != null;
    el.editBanner.hidden = !editando;
    if (editando) el.editBannerNumero.textContent = formatarNumero(numeroEmEdicao);
    if (!el.btnPdf.disabled) el.btnPdf.textContent = editando ? 'Salvar e gerar PDF' : 'Emitir e gerar PDF';
    el.numeroHint.hidden = editando || !Nuvem.ativa();
  }

  function renderRodapeEmpresa() {
    el.pvRazaoSocial.textContent = EMPRESA.razaoSocial + ' — CNPJ ' + EMPRESA.cnpj;
    el.pvRodapeInfo.textContent = EMPRESA.telefone;
  }

  function marcarAlterado() {
    alterado = true;
    atualizarPreview();
  }

  // ---------- Histórico ----------
  function ordenarHistorico() {
    historico.sort((a, b) => numeroInt(b.numero) - numeroInt(a.numero));
  }

  async function carregarHistorico() {
    try {
      historico = await Store.listar();
    } catch (err) {
      historico = [];
      el.storageAviso.hidden = false;
      el.storageAviso.textContent = 'Este navegador não permite guardar o histórico. Use o Chrome ou o Safari fora da aba anônima.';
    }
    await migrarHistoricoAntigo();
    ordenarHistorico();
  }

  // Busca a lista oficial na planilha e atualiza a cópia guardada no aparelho.
  let sincronizando = null;
  function sincronizar() {
    if (!Nuvem.ativa()) { renderNuvem(); return Promise.resolve(); }
    if (sincronizando) return sincronizando;
    el.nuvemStatus.textContent = 'Atualizando a partir da planilha…';
    sincronizando = (async () => {
      try {
        const resp = await Nuvem.chamar('listar');
        historico = resp.recibos || [];
        ordenarHistorico();
        try { await Store.substituirTudo(historico); } catch (e) { /* cópia local é opcional */ }
        ultimaSync = new Date();
        erroSync = '';
      } catch (err) {
        erroSync = err.message;
      } finally {
        sincronizando = null;
        renderNuvem();
        renderHistorico();
        atualizarPreview();
      }
    })();
    return sincronizando;
  }
  let ultimaSync = null;
  let erroSync = '';

  function renderNuvem() {
    const ativa = Nuvem.ativa();
    el.nuvemForm.hidden = ativa;
    el.btnDesconectar.hidden = !ativa;
    el.btnAtualizar.hidden = !ativa;
    el.nuvemCampoUrl.hidden = Boolean(PLANILHA_URL);
    el.nuvemStatus.classList.toggle('is-erro', Boolean(ativa && erroSync));
    if (!ativa) {
      el.nuvemStatus.textContent = 'Não conectado. Os recibos estão só neste aparelho.';
    } else if (erroSync) {
      el.nuvemStatus.textContent = erroSync + ' Mostrando a cópia guardada neste aparelho.';
    } else if (ultimaSync) {
      el.nuvemStatus.textContent = 'Conectado. Atualizado às ' + ultimaSync.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '.';
    } else {
      el.nuvemStatus.textContent = 'Conectado.';
    }
    document.getElementById('backupSecao').hidden = ativa;
    el.backupTexto.textContent = ativa
      ? 'Os recibos ficam na planilha e este aparelho guarda uma cópia. O backup em arquivo é opcional.'
      : 'Os recibos ficam guardados neste aparelho. Exporte um backup de vez em quando e guarde no Drive ou no WhatsApp; para passar para outro celular, use Importar.';
  }

  function mesmoRecibo(a, b) {
    return normalizar(a.nomePagador) === normalizar(b.nomePagador) && Number(a.valorCentavos) === Number(b.valorCentavos);
  }

  async function conectarPlanilha() {
    const url = (PLANILHA_URL || el.nuvemUrl.value).trim();
    const pin = el.nuvemPin.value.trim();
    if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(url)) { toast('Cole o endereço do App da Web (começa com https://script.google.com/)'); el.nuvemUrl.focus(); return; }
    if (!pin) { toast('Digite o PIN da planilha'); el.nuvemPin.focus(); return; }
    const cred = { url: url, pin: pin };
    el.btnConectar.disabled = true;
    el.btnConectar.textContent = 'Conectando…';
    try {
      const remotos = (await Nuvem.chamar('listar', null, cred)).recibos || [];
      const porNumero = new Map(remotos.map((r) => [numeroInt(r.numero), r]));
      const enviar = [], conflitos = [];
      historico.forEach((r) => {
        const outro = porNumero.get(numeroInt(r.numero));
        if (!outro) enviar.push(r);
        else if (!mesmoRecibo(r, outro)) conflitos.push(r.numero);
      });
      if (conflitos.length && !confirm(
        'Os recibos ' + conflitos.join(', ') + ' deste aparelho têm o mesmo número de outros recibos que já estão na planilha. ' +
        'Eles não serão enviados e vão sair do histórico deste aparelho.\n\nSe quiser guardá-los, toque em Cancelar e use "Exportar backup" antes.\n\nConectar mesmo assim?')) return;
      if (enviar.length) {
        const r = await Nuvem.chamar('importar', { recibos: enviar }, cred);
        toast(r.importados.length + ' recibo(s) deste aparelho enviados para a planilha');
      }
      localStorage.setItem(LS.planilhaUrl, url);
      localStorage.setItem(LS.pin, pin);
      el.nuvemPin.value = '';
      await sincronizar();
      if (!enviar.length) toast('Planilha conectada');
    } catch (err) {
      alert(err.message);
    } finally {
      el.btnConectar.disabled = false;
      el.btnConectar.textContent = 'Conectar';
    }
  }

  el.btnConectar.addEventListener('click', conectarPlanilha);
  el.btnAtualizar.addEventListener('click', () => sincronizar());
  el.btnDesconectar.addEventListener('click', () => {
    if (!confirm('Desconectar este aparelho da planilha? Os recibos continuam na planilha; aqui fica só a cópia atual.')) return;
    localStorage.removeItem(LS.pin);
    if (!PLANILHA_URL) localStorage.removeItem(LS.planilhaUrl);
    // continua a numeração local a partir do maior número conhecido
    definirContador(maiorNumeroEmitido() + 1);
    erroSync = '';
    renderNuvem();
    atualizarPreview();
  });

  // Versão anterior guardava até 50 recibos no localStorage. Move tudo para o IndexedDB.
  async function migrarHistoricoAntigo() {
    const raw = localStorage.getItem(LS.history);
    if (!raw) return;
    let antigos = [];
    try { antigos = JSON.parse(raw) || []; } catch (e) { antigos = []; }
    const existentes = new Set(historico.map((r) => r.numero));
    const novos = antigos
      .filter((r) => r && r.numero && !existentes.has(r.numero))
      .map((r) => {
        const rec = Object.assign({}, r);
        if (rec.assinaturaSrc === ASSINATURA_PADRAO_DATA_URI) delete rec.assinaturaSrc;
        rec.emitidoEm = rec.emitidoEm || rec.timestamp || Date.now();
        rec.atualizadoEm = rec.atualizadoEm || rec.timestamp || Date.now();
        delete rec.timestamp;
        return rec;
      });
    try {
      if (novos.length) await Store.salvarVarios(novos);
      historico = historico.concat(novos);
      localStorage.removeItem(LS.history);
    } catch (e) { /* mantém o antigo se não conseguir migrar */ }
  }

  function filtrarHistorico(busca) {
    const q = normalizar(busca).trim();
    if (!q) return historico;
    const qDigitos = q.replace(/\D/g, '');
    return historico.filter((r) => {
      const texto = normalizar([r.numero, r.nomePagador, r.descricaoServico, r.numeroDocumento, r.nomeResponsavel, dataCurta(r.data)].join(' '));
      if (texto.includes(q)) return true;
      if (qDigitos && String(numeroInt(r.numero)) === String(parseInt(qDigitos, 10))) return true;
      return false;
    });
  }

  function chaveMes(iso) {
    return iso ? iso.slice(0, 7) : 'sem-data';
  }
  function rotuloMes(chave) {
    if (chave === 'sem-data') return 'Sem data';
    const [a, m] = chave.split('-').map(Number);
    return capitalizar(MESES[m - 1]) + ' de ' + a;
  }

  function renderHistorico() {
    const total = historico.length;
    el.histCount.textContent = total ? String(total) : '';
    el.histCount.hidden = !total;

    const lista = filtrarHistorico(el.histBusca.value);
    el.historyList.innerHTML = '';
    el.historyEmpty.hidden = lista.length > 0;
    el.historyEmpty.textContent = total ? 'Nenhum recibo encontrado para essa busca.' : 'Nenhum recibo emitido ainda. Os recibos aparecem aqui assim que você gera o PDF.';

    const soma = lista.reduce((s, r) => s + (r.valorCentavos || 0), 0);
    el.historyResumo.textContent = lista.length
      ? lista.length + (lista.length === 1 ? ' recibo' : ' recibos') + ' · ' + formatarMoeda(soma)
      : '';

    // Agrupa por mês da data do recibo (lista já vem do mais novo para o mais antigo)
    const grupos = new Map();
    lista.forEach((r) => {
      const k = chaveMes(r.data);
      if (!grupos.has(k)) grupos.set(k, []);
      grupos.get(k).push(r);
    });
    const chaves = Array.from(grupos.keys()).sort().reverse();

    const frag = document.createDocumentFragment();
    chaves.forEach((k) => {
      const itens = grupos.get(k);
      const somaMes = itens.reduce((s, r) => s + (r.valorCentavos || 0), 0);
      const h = document.createElement('li');
      h.className = 'history-month';
      h.innerHTML = '<span>' + escapeHtml(rotuloMes(k)) + '</span><span>' + escapeHtml(formatarMoeda(somaMes)) + '</span>';
      frag.appendChild(h);

      itens.forEach((r) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'history-item';
        b.innerHTML =
          '<span class="history-item-main">' +
            '<span class="history-item-name">' + escapeHtml(r.nomePagador || 'Sem nome') + '</span>' +
            '<span class="history-item-meta">' + escapeHtml(r.numero) + ' · ' + escapeHtml(dataCurta(r.data)) +
              (r.descricaoServico ? ' · ' + escapeHtml(r.descricaoServico) : '') + '</span>' +
          '</span>' +
          '<span class="history-item-value">' + escapeHtml(formatarMoeda(r.valorCentavos || 0)) + '</span>';
        b.addEventListener('click', () => abrirDetalhe(r));
        li.appendChild(b);
        frag.appendChild(li);
      });
    });
    el.historyList.appendChild(frag);
  }

  async function salvarRecibo(recibo) {
    await Store.salvar(recibo);
    const idx = historico.findIndex((r) => r.numero === recibo.numero);
    if (idx >= 0) historico[idx] = recibo; else historico.push(recibo);
    ordenarHistorico();
    renderHistorico();
  }

  // ---------- Folha de detalhes ----------
  function abrirDetalhe(r) {
    reciboAberto = r;
    el.sheetNumero.textContent = 'Recibo ' + r.numero;
    el.sheetValor.textContent = formatarMoeda(r.valorCentavos || 0);
    el.sheetNome.textContent = r.nomePagador || 'Sem nome';
    el.sheetDoc.textContent = r.numeroDocumento ? r.tipoDocumento + ' ' + r.numeroDocumento : '—';
    el.sheetDescricao.textContent = r.descricaoServico || '—';
    el.sheetData.textContent = (r.cidade || '') + ', ' + dataPorExtenso(r.data);
    el.sheetResponsavel.textContent = r.nomeResponsavel || '—';
    if (typeof el.sheet.showModal === 'function') el.sheet.showModal();
    else el.sheet.setAttribute('open', '');
  }
  function fecharDetalhe() {
    if (typeof el.sheet.close === 'function') el.sheet.close();
    else el.sheet.removeAttribute('open');
  }

  function preencherFormulario(r) {
    el.nomePagador.value = r.nomePagador || '';
    el.tipoDocumento.value = r.tipoDocumento || 'CPF';
    el.numeroDocumento.value = r.numeroDocumento || '';
    valorCentavos = r.valorCentavos || 0;
    el.valor.value = valorCentavos ? formatarCentavos(valorCentavos) : '';
    el.valorExtenso.value = r.valorExtenso || '';
    extensoAutoValue = valorPorExtenso(valorCentavos);
    el.descricaoServico.value = r.descricaoServico || '';
    el.cidade.value = r.cidade || CIDADE_PADRAO;
    el.nomeResponsavel.value = r.nomeResponsavel || '';
  }

  function podeDescartar() {
    return !alterado || confirm('O recibo que está no formulário tem alterações não salvas. Descartar?');
  }

  // Reimprime um recibo do histórico exatamente como foi emitido.
  let imprimindoHistorico = false;
  function imprimirDoHistorico(r) {
    renderRecibo(r, numeroInt(r.numero), r.assinaturaSrc || ASSINATURA_PADRAO_DATA_URI);
    imprimindoHistorico = true;
    fecharDetalhe();
    // pequeno atraso para o Safari fechar o dialog antes de abrir a impressão
    setTimeout(() => {
      window.print();
      // alguns navegadores móveis não disparam afterprint
      setTimeout(restaurarDepoisDeImprimir, 1000);
    }, 150);
  }
  function restaurarDepoisDeImprimir() {
    if (!imprimindoHistorico) return;
    imprimindoHistorico = false;
    atualizarPreview();
  }
  window.addEventListener('afterprint', restaurarDepoisDeImprimir);

  el.sheetFechar.addEventListener('click', fecharDetalhe);
  el.sheet.addEventListener('click', (e) => { if (e.target === el.sheet) fecharDetalhe(); });
  el.sheetPdf.addEventListener('click', () => { if (reciboAberto) imprimirDoHistorico(reciboAberto); });
  el.sheetEditar.addEventListener('click', () => {
    if (!reciboAberto || !podeDescartar()) return;
    preencherFormulario(reciboAberto);
    el.dataRecibo.value = reciboAberto.data || todayISO();
    numeroEmEdicao = numeroInt(reciboAberto.numero);
    alterado = false;
    fecharDetalhe();
    irPara('emitir');
    atualizarPreview();
  });
  el.sheetDuplicar.addEventListener('click', () => {
    if (!reciboAberto || !podeDescartar()) return;
    preencherFormulario(reciboAberto);
    el.dataRecibo.value = todayISO();
    numeroEmEdicao = null;
    alterado = true;
    fecharDetalhe();
    irPara('emitir');
    atualizarPreview();
    toast('Dados copiados para um novo recibo ' + formatarNumero(proximoNumero()));
  });
  el.sheetExcluir.addEventListener('click', async () => {
    if (!reciboAberto) return;
    if (!confirm('Excluir o recibo ' + reciboAberto.numero + ' de ' + (reciboAberto.nomePagador || 'sem nome') + '? Isso não pode ser desfeito.')) return;
    const numero = reciboAberto.numero;
    if (Nuvem.ativa()) {
      try { await Nuvem.chamar('excluir', { numero: numero }); } catch (err) { alert(err.message); return; }
    }
    try { await Store.excluir(numero); } catch (e) { /* cópia local */ }
    historico = historico.filter((r) => r.numero !== numero);
    if (numeroEmEdicao === numeroInt(numero)) { numeroEmEdicao = null; atualizarPreview(); }
    fecharDetalhe();
    renderHistorico();
    toast('Recibo ' + numero + ' excluído');
  });

  // ---------- Navegação entre abas ----------
  function irPara(view) {
    const emitir = view === 'emitir';
    el.viewEmitir.classList.toggle('is-hidden', !emitir);
    el.viewHistorico.classList.toggle('is-hidden', emitir);
    el.tabs.forEach((t) => {
      const ativo = t.dataset.view === view;
      t.classList.toggle('is-active', ativo);
      t.setAttribute('aria-current', ativo ? 'page' : 'false');
    });
    if (!emitir) { renderHistorico(); renderNuvem(); sincronizar(); }
    window.scrollTo({ top: 0 });
  }
  el.tabs.forEach((t) => t.addEventListener('click', () => irPara(t.dataset.view)));
  el.histBusca.addEventListener('input', renderHistorico);

  // ---------- Backup ----------
  el.btnExportar.addEventListener('click', () => {
    if (!historico.length) { toast('Ainda não há recibos para exportar'); return; }
    const dados = {
      app: 'recibo-translux',
      versao: 1,
      exportadoEm: new Date().toISOString(),
      proximoNumero: proximoNumero(),
      recibos: historico
    };
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
    const nome = 'recibos-translux-' + todayISO() + '.json';
    const file = typeof File === 'function' ? new File([blob], nome, { type: 'application/json' }) : null;
    // No celular, abre o menu de compartilhar (WhatsApp, Drive, Arquivos...). No computador, baixa o arquivo.
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'Backup dos recibos Translux' }).catch(() => {});
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  el.btnImportar.addEventListener('click', () => el.inputImportar.click());
  el.inputImportar.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dados = JSON.parse(await file.text());
      const lista = Array.isArray(dados) ? dados : dados.recibos;
      if (!Array.isArray(lista)) throw new Error('formato');
      if (Nuvem.ativa()) {
        const r = await Nuvem.chamar('importar', { recibos: lista });
        await sincronizar();
        toast(r.importados.length + ' enviado(s) para a planilha' + (r.conflitos.length ? '; ' + r.conflitos.length + ' com número já usado ficaram de fora' : ''));
        return;
      }
      const porNumero = new Map(historico.map((r) => [r.numero, r]));
      const aGravar = [];
      lista.forEach((r) => {
        if (!r || !r.numero) return;
        const atual = porNumero.get(r.numero);
        if (!atual || (r.atualizadoEm || 0) > (atual.atualizadoEm || 0)) {
          aGravar.push(r);
          porNumero.set(r.numero, r);
        }
      });
      if (aGravar.length) await Store.salvarVarios(aGravar);
      historico = Array.from(porNumero.values());
      ordenarHistorico();
      if (dados.proximoNumero) definirContador(Math.max(proximoNumero(), dados.proximoNumero));
      renderHistorico();
      atualizarPreview();
      toast(aGravar.length ? aGravar.length + ' recibo(s) importado(s)' : 'Nada novo nesse backup');
    } catch (err) {
      alert(err.message && err.message !== 'formato' && !(err instanceof SyntaxError) ? err.message : 'Não consegui ler esse arquivo. Escolha um backup exportado por este app (.json).');
    }
  });

  // ---------- Eventos: valor / extenso ----------
  el.valor.addEventListener('input', () => {
    const digitos = el.valor.value.replace(/\D/g, '');
    valorCentavos = digitos === '' ? 0 : parseInt(digitos, 10);
    el.valor.value = digitos === '' ? '' : formatarCentavos(valorCentavos);
    atualizarExtensoAutomatico();
    marcarAlterado();
  });

  function atualizarExtensoAutomatico() {
    const novoValor = valorPorExtenso(valorCentavos);
    if (el.valorExtenso.value === '' || el.valorExtenso.value === extensoAutoValue) {
      el.valorExtenso.value = novoValor;
    }
    extensoAutoValue = novoValor;
  }

  el.btnRecalcExtenso.addEventListener('click', () => {
    extensoAutoValue = valorPorExtenso(valorCentavos);
    el.valorExtenso.value = extensoAutoValue;
    marcarAlterado();
  });

  [el.valorExtenso, el.nomePagador, el.numeroDocumento, el.descricaoServico, el.cidade, el.dataRecibo, el.nomeResponsavel]
    .forEach((input) => input.addEventListener('input', marcarAlterado));
  el.tipoDocumento.addEventListener('change', marcarAlterado);

  // ---------- Assinatura: upload / drag&drop ----------
  el.btnTrocarAssinatura.addEventListener('click', () => el.inputAssinatura.click());
  el.inputAssinatura.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) carregarAssinaturaDeArquivo(e.target.files[0]);
  });
  ['dragenter', 'dragover'].forEach((evt) =>
    el.signatureDropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.signatureDropzone.classList.add('dragover');
    })
  );
  ['dragleave', 'drop'].forEach((evt) =>
    el.signatureDropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.signatureDropzone.classList.remove('dragover');
    })
  );
  el.signatureDropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) carregarAssinaturaDeArquivo(file);
  });

  // ---------- Ações principais ----------
  el.btnPdf.addEventListener('click', async () => {
    const d = coletarFormulario();
    if (!d.nomePagador || d.valorCentavos <= 0) {
      toast('Preencha pelo menos o nome de quem pagou e o valor');
      (d.nomePagador ? el.valor : el.nomePagador).focus();
      return;
    }
    const editando = numeroEmEdicao != null;
    const n = numeroAtual();
    const numero = formatarNumero(n);
    const anterior = historico.find((r) => r.numero === numero);
    const assinatura = getAssinaturaSrc();
    const recibo = Object.assign({}, d, {
      numero: numero,
      emitidoEm: anterior ? anterior.emitidoEm : Date.now(),
      atualizadoEm: Date.now()
    });
    if (assinatura !== ASSINATURA_PADRAO_DATA_URI) recibo.assinaturaSrc = assinatura;

    let salvo = recibo;
    if (Nuvem.ativa()) {
      // A planilha dá o número oficial, assim dois celulares nunca usam o mesmo.
      el.btnPdf.disabled = true;
      el.btnPdf.textContent = 'Salvando na planilha…';
      try {
        const resp = await Nuvem.chamar(editando ? 'salvar' : 'emitir', { recibo: recibo });
        salvo = resp.recibo;
      } catch (err) {
        alert(err.message + '\n\nO recibo não foi emitido.');
        return;
      } finally {
        el.btnPdf.disabled = false;
      }
      try { await salvarRecibo(salvo); } catch (e) { /* cópia local é opcional */ }
    } else {
      try {
        await salvarRecibo(salvo);
      } catch (err) {
        alert('Não foi possível salvar o recibo no histórico deste aparelho. O PDF será gerado mesmo assim.');
      }
      if (!editando) definirContador(n + 1);
    }
    // A partir daqui o formulário está "editando" o recibo emitido: correções
    // feitas agora atualizam o mesmo número em vez de criar outro.
    numeroEmEdicao = numeroInt(salvo.numero);
    alterado = false;
    atualizarPreview();
    toast(editando ? 'Recibo ' + salvo.numero + ' atualizado' : 'Recibo ' + salvo.numero + ' salvo no histórico');
    setTimeout(() => window.print(), 300);
  });

  el.btnNovo.addEventListener('click', () => {
    if (!podeDescartar()) return;
    numeroEmEdicao = null;
    alterado = false;

    el.nomePagador.value = '';
    el.tipoDocumento.value = 'CPF';
    el.numeroDocumento.value = '';
    el.valor.value = '';
    valorCentavos = 0;
    el.valorExtenso.value = '';
    extensoAutoValue = '';
    el.descricaoServico.value = '';
    el.dataRecibo.value = todayISO();

    atualizarPreview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    el.nomePagador.focus();
  });

  $('editBannerNovo').addEventListener('click', () => el.btnNovo.click());

  // Avisa antes de fechar a aba com recibo preenchido e não salvo
  window.addEventListener('beforeunload', (e) => {
    if (alterado) { e.preventDefault(); e.returnValue = ''; }
  });

  // ---------- Inicialização ----------
  async function init() {
    document.querySelectorAll('.appbar-logo, .receipt-logo').forEach((img) => {
      img.src = LOGO_DATA_URI;
    });
    el.cidade.value = CIDADE_PADRAO;
    el.dataRecibo.value = todayISO();
    aplicarAssinatura(getAssinaturaSrc());
    renderRodapeEmpresa();
    atualizarPreview();

    // Pede ao navegador para não apagar os dados do app por falta de espaço
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }

    await carregarHistorico();
    renderHistorico();
    renderNuvem();
    atualizarPreview();
    sincronizar();
  }

  init();
})();

const VERSAO = "cc25292b9d";
const ARQUIVOS = ["apple-touch-icon.png","assets/Andika-Bold-DU9TL9lB.woff2","assets/AtkinsonHyperlegible-Bold-DND0wAMM.ttf","assets/DancingScript-wght-CphQ46uv.ttf","assets/PlaywriteBR-wght-C3pvu-Z0.ttf","assets/abacate-aCFEHcv_.webp","assets/abacaxi-CxHCNLei.webp","assets/abobora-DMdWpHZK.webp","assets/abobrinha-DtsYADq3.webp","assets/acerola-BDg0KluM.webp","assets/agriao-CwoPbuO-.webp","assets/alface-Dqa2U3LM.webp","assets/alho-CoY1rrv0.webp","assets/ameixa-iaY8uZAC.webp","assets/amora-7nIE0o2k.webp","assets/arara-caninde-CsFsxHPu.mp3","assets/arara-caninde-CsXhSK7b.webp","assets/banana-DJ4-Z6U7.webp","assets/bandolim-cWp4WvgJ.webp","assets/bandolim-e0ekrqeg.mp3","assets/banjo-Bd4Sof9r.webp","assets/banjo-gxEpRgS9.mp3","assets/batata-baroa-D3hQjbhm.webp","assets/batata-doce-xBvjf800.webp","assets/batata-inglesa-bLUkj7Ql.webp","assets/beija-flor-tesoura-CNHDa7Wg.mp3","assets/beija-flor-tesoura-DI5deP4w.webp","assets/bem-te-vi-CVeG4h2_.webp","assets/bem-te-vi-DovueZfo.mp3","assets/berinjela-ChuvusrR.webp","assets/beterraba-9eryAgSg.webp","assets/blue-jay-2l_kas99.webp","assets/blue-jay-yzJ3egIs.mp3","assets/bluebonnet-dvgdK_gH.webp","assets/brocolis-CTCSeS4O.webp","assets/buganvilia-BwKbaimB.webp","assets/bumbo-B1cJUlD_.mp3","assets/bumbo-CwADgwTx.webp","assets/caixa--mOjQmG_.mp3","assets/caixa-Dc56Dmfz.webp","assets/caju-apn7rjg-.webp","assets/caliandra-do-cerrado-lUOoZ9h3.webp","assets/canario-da-terra-0hxMBYo0.webp","assets/canario-da-terra-D9L_uby-.mp3","assets/caqui-Dbfo9a3e.webp","assets/cara-CYy5vj7R.webp","assets/carambola-CzQcBCe-.webp","assets/carcara-Cw3_VPKt.mp3","assets/carcara-DQxU4qTz.webp","assets/cebola-CbDnW8q9.webp","assets/cebolinha-CBVwxmgQ.webp","assets/cenoura-lsw1_NlK.webp","assets/chuchu-dWezE_T6.webp","assets/clarinete-DVgjxHo2.webp","assets/clarinete-DhwUFzo8.mp3","assets/coco-BSvo6cdy.webp","assets/coentro-DlUjrk3A.webp","assets/contrabaixo-DyObN20x.webp","assets/contrabaixo-KloK1jCg.mp3","assets/coruja-buraqueira-CmnsHpkx.mp3","assets/coruja-buraqueira-lgh_vx55.webp","assets/couve-DTYvTN7W.webp","assets/couve-flor-Bq5SIxUa.webp","assets/cravo-D6xRxBPD.webp","assets/dalia-DKBw2jCT.webp","assets/espinafre-CtJq9Ypf.webp","assets/fagote-DeuB1sX4.mp3","assets/fagote-wzCbuexQ.webp","assets/figo-BykCxAee.webp","assets/flauta-doce-DRTZbguz.webp","assets/flauta-doce-DhYrKh3v.mp3","assets/flauta-transversal-BSb90ZAK.mp3","assets/flauta-transversal-V1ZwqVTo.webp","assets/flor-de-lis-CWo6ZlnD.webp","assets/flor-de-maracuja-UwzhnUxv.webp","assets/flor-de-pequi-Ds_1P_H4.webp","assets/gaita-de-foles-BKTH1Oio.webp","assets/gaita-de-foles-CUUSXUFJ.mp3","assets/garca-branca-grande-DxnUHAah.mp3","assets/garca-branca-grande-ieRnCB-8.webp","assets/girassol-Bu5XWYlJ.webp","assets/goiaba-CR46ICpY.webp","assets/harpa-BlQoSUvU.mp3","assets/harpa-Cz2BFtbg.webp","assets/hibisco-DYM8WgrT.webp","assets/hortensia-Bz2qxD1n.webp","assets/icone-B4-DPmMM.svg","assets/icone-BoZDLfpr.svg","assets/icone-CEY_JBMd.svg","assets/icone-CkTVFMJA.svg","assets/icone-CpFXYSsX.svg","assets/icone-Cvwh8yRw.svg","assets/icone-D7QCQoPc.svg","assets/icone-D7yE6B50.svg","assets/icone-DcyM-jcy.svg","assets/icone-DtVUBKwc.svg","assets/icone-JZOuGZjO.svg","assets/icone-uzIwYo-_.svg","assets/index-iixHS5Ls.js","assets/index-qDJ7kxCh.css","assets/inhame-BlgJfIk9.webp","assets/ipe-amarelo-DYWDXKeh.webp","assets/ipe-roxo-BXaJqAAk.webp","assets/jabuticaba-DL6gTqvx.webp","assets/jasmim-D4nggeSz.webp","assets/jilo-BFxVVqV-.webp","assets/joao-de-barro-BtNLC4Ku.mp3","assets/joao-de-barro-Dk7QHLjW.webp","assets/kiwi-DzWWoKL2.webp","assets/laranja-Bg-yhPu3.webp","assets/lavanda-oHMThVse.webp","assets/limao-siciliano-DXb-JWQ3.webp","assets/limao-taiti-F8_JI6dz.webp","assets/lirio-DgIj27C4.webp","assets/lotus-DI1WKt_a.webp","assets/maca-verde-vranvNOG.webp","assets/mamao-B9tzc5W3.webp","assets/manaca-da-serra-Bpg-MNsD.webp","assets/mandioca-B5Iu8TQ1.webp","assets/manga-BQvY7NBL.webp","assets/maracuja-CpfyRDd0.webp","assets/margarida-BObzfK-0.webp","assets/maxixe-CMceQMU_.webp","assets/melancia-CN6X3nRS.webp","assets/melao-BmFO25h2.webp","assets/milho-DfyxDvjY.webp","assets/morango-D0As3mBn.webp","assets/nabo-DnXx1ub9.webp","assets/nectarina-DMvPm8x0.webp","assets/northern-mockingbird-BRwtcEgu.mp3","assets/northern-mockingbird-D8mZcLKh.webp","assets/oboe-GkzBua1R.mp3","assets/oboe-GxpdVQ92.webp","assets/onze-horas-DkxI1mg0.webp","assets/orquidea-BICDYj5k.webp","assets/paineira-C4MIWJkW.webp","assets/pepino-BmvTrbpa.webp","assets/pera-DPkfAxwZ.webp","assets/periquito-de-encontro-amarelo-CD3RwWMn.webp","assets/periquito-de-encontro-amarelo-CTqAocy9.mp3","assets/pessego-C0-zZrVD.webp","assets/piano-XMCeWKfh.mp3","assets/piano-wF5Cn0Z5.webp","assets/pica-pau-do-campo-BIwmcmNj.mp3","assets/pica-pau-do-campo-DoU6A5oy.webp","assets/pimentao-umJDvdkh.webp","assets/pitaia-lzcu9NTz.webp","assets/pitanga-soJzYmAK.webp","assets/pomba-asa-branca-B9-qWwCD.webp","assets/pomba-asa-branca-JprMBrAk.mp3","assets/pratos-B3MixzRe.webp","assets/pratos-gYqvzcof.mp3","assets/quaresmeira-DOJ0EE1a.webp","assets/quero-quero-Cc91KbUL.mp3","assets/quero-quero-DyP6asZo.webp","assets/quiabo-BjjOZ-am.webp","assets/rabanete-xHK82UJ4.webp","assets/repinique-D1mNeOdn.mp3","assets/repinique-sS7A9Gvu.webp","assets/repolho-roxo-DMn9lFh4.webp","assets/rolinha-roxa-3j2PwZ1n.webp","assets/rolinha-roxa-43m5dIRp.mp3","assets/roma-CCsLroTs.webp","assets/rosa-RfodZChw.webp","assets/rucula-CCYcrTYs.webp","assets/sabia-laranjeira-D2Jaotxu.mp3","assets/sabia-laranjeira-DZ0Q_ChK.webp","assets/salsinha-CBKg__rT.webp","assets/sanhacu-cinzento-Bj8gTYdU.mp3","assets/sanhacu-cinzento-CmgisXlb.webp","assets/sempre-viva-CGGdDnVd.webp","assets/seriema-BGyoqijP.mp3","assets/seriema-BuyLyxRf.webp","assets/sofre-B_UDcnk0.webp","assets/sofre-CINS1evo.mp3","assets/taioba-BS5ZbOx0.webp","assets/tamarindo-CDT6Uv9P.webp","assets/tangerina-Devebnj2.webp","assets/tomate-CmG3cPyK.webp","assets/triangulo-ACVH6DtU.webp","assets/triangulo-BjNy996B.mp3","assets/trinca-ferro-BJP8TEkf.webp","assets/trinca-ferro-LdCksSrj.mp3","assets/trombone-CI8JQyyy.mp3","assets/trombone-Dwh_lprw.webp","assets/trompete-Cg5LXk61.webp","assets/trompete-DynVLFrk.mp3","assets/tuba-CJrYT7eP.webp","assets/tuba-Ds1ZHGhF.mp3","assets/tucano-toco-C0CLsTgf.webp","assets/tucano-toco-CKjmepEd.mp3","assets/tulipa-DSCIJ8Ne.webp","assets/uva-verde-BnI5Gjha.webp","assets/vagem-BTqGs-4Q.webp","assets/violao-CIfwG74l.mp3","assets/violao-EiRqJw4W.webp","assets/violeta-DBxRhoqM.webp","assets/violino-D27dhEHU.webp","assets/violino-Zy2b6cFc.mp3","assets/violoncelo-DceBs_tg.mp3","assets/violoncelo-LvrbRbnU.webp","assets/vitoria-regia-B0KdKL3F.webp","icone-192.png","icone-512.png","icone-mascaravel-512.png","icone.svg","index.html","manifest.webmanifest","versao.json"];
// O service worker do aplicativo (SPEC-0012 DT8, DT9, passo 0012c): o modelo. O build (o plugin
// "bits-sem-internet" do vite.config.ts) põe antes dele a versão e a lista de todos os arquivos do site, e o
// grava como sw.js, na raiz do site. Roda no navegador, num contexto próprio, sem acesso às telas.
//
// - Instalar: guarda TODOS os arquivos de uma vez (cache.addAll). Se um falhar, a versão inteira falha e
//   tenta de novo na próxima abertura: uma versão pela metade nunca é usada (DT8).
// - Esperar: a versão nova não toma o lugar da antiga sozinha. Quem a ativa é o aplicativo, ao abrir, fora
//   da apresentação, com a mensagem "ativar" (DT9). Com o aplicativo fechado, o navegador ativa sozinho.
// - Atender: tudo vem do que foi guardado; só o que não está guardado vai à internet. Abrir o endereço do
//   aplicativo (a navegação) recebe sempre o index.html guardado.

/* global self, caches, URL, fetch, VERSAO, ARQUIVOS */
const PREFIXO = 'bits-virtual-';
const GUARDADO = `${PREFIXO}${VERSAO}`;

self.addEventListener('install', (evento) => {
  evento.waitUntil(caches.open(GUARDADO).then((guardado) => guardado.addAll(ARQUIVOS)));
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((nome) => nome.startsWith(PREFIXO) && nome !== GUARDADO).map((nome) => caches.delete(nome))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (evento) => {
  if (evento.data === 'ativar') self.skipWaiting();
});

self.addEventListener('fetch', (evento) => {
  const pedido = evento.request;
  if (pedido.method !== 'GET' || new URL(pedido.url).origin !== self.location.origin) return;
  const procurado = pedido.mode === 'navigate' ? new URL('index.html', self.registration.scope).href : pedido;
  evento.respondWith(
    caches
      .open(GUARDADO)
      // O Vary do servidor (Origin, Accept-Encoding) não importa aqui: o arquivo guardado é o mesmo.
      .then((guardado) => guardado.match(procurado, { ignoreSearch: true, ignoreVary: true }))
      .then((resposta) => resposta ?? fetch(pedido)),
  );
});

/* CogniFlux — tela inicial, menu (12 jogos em grade) e inicialização */
(function () {
  'use strict';
  var DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  var grade = CF.$('grade');

  CF.jogos.forEach(function (j) {                       // um cartão por jogo, na ordem dos <script> do index.html
    var b = CF.h('button', 'foc cartao-jogo', [CF.tile(j.id), CF.h('span', 'cj-nome', j.titulo)], function () { CF.abrirJogo(j.id); });
    b.setAttribute('data-id', j.id); grade.appendChild(b);
  });

  function relogio() {                                  // data e hora ajudam na orientação do paciente
    var d = new Date(), h = d.getHours();
    if (CF.tela === 'menu') {
      CF.$('topo-info').textContent = DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()] + ' · ' + pad(h) + ':' + pad(d.getMinutes());
      CF.$('barra-v').style.width = '0';
    } else if (CF.tela === 'inicio') {
      CF.$('ini-sd').textContent = h < 12 ? 'Bom dia!' : h < 18 ? 'Boa tarde!' : 'Boa noite!';
      CF.$('ini-dia').textContent = 'Hoje é ' + DIAS[d.getDay()];
      CF.$('ini-data').textContent = d.getDate() + ' de ' + MESES[d.getMonth()];
      CF.$('ini-hora').textContent = pad(h) + ':' + pad(d.getMinutes());
    }
  }

  /* Tela inicial: só o OK (3) funciona; os outros botões ficam apagados */
  CF.inicioIniciar = function () {
    CF.aoAcao = function (a) { if (a === 'ok') CF.irMenu(); return true; };
    relogio(); CF.focar(CF.$('ini-bt'));
  };
  CF.$('ini-bt').onclick = function () { CF.irMenu(); };

  /* Menu: o botão 4 volta para a tela inicial */
  CF.menuIniciar = function () {
    CF.aoAcao = function (a) { if (a === 'voltar') { CF.irInicio(); return true; } return false; };
    relogio();
    var alvo = grade.querySelector('[data-id="' + (CF.ultimoJogo || CF.jogos[0].id) + '"]') || grade.firstChild;
    CF.focar(alvo);                                     // lembra o último jogo escolhido
  };

  /* ligações de toque dos 4 botões do rodapé */
  var botoes = document.querySelectorAll('#botoes .bt');
  for (var k = 0; k < botoes.length; k++) (function (b) {
    b.addEventListener('click', function () { CF.acao(b.getAttribute('data-acao')); b.blur(); });
  })(botoes[k]);

  CF.inicioIniciar();
  setInterval(relogio, 20000);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () {});
})();

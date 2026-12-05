/* Jogo da Memória — encontre os pares iguais. Gradual: cada tabuleiro concluído sem muitos erros aumenta o nº de pares (2, 3, 4, 5, 6 e 8); 30 tabuleiros. */
(function () {
  var EMOJIS = ['🍎', '🍌', '🍇', '🍊', '🐶', '🐱', '🌻', '🚗', '🏠', '⭐', '🎈', '🍰'];
  var PARES = [2, 3, 4, 5, 6, 8], COLUNAS = [2, 3, 4, 4, 4, 4];
  CF.registrar({
    id: 'pares', titulo: 'Jogo da Memória', icone: '🃏', descricao: 'Encontre os pares iguais.', rodadas: 30,
    intro: 'Vire duas cartas. Encontre as figuras iguais.',
    iniciar: function () {
      var ultimoTabuleiro = null;
      CF.rodadas({ maxNivel: 5, sobe: 1, preparar: function (i, nivel, palco) {
        var J = CF.jogo, np = PARES[nivel], cols = COLUNAS[nivel], abertas = [], achados = 0, erros = 0, trav = false;
        CF.instr('Vire duas cartas iguais.');
        var grade = CF.h('div', 'cartas'); grade.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)'; palco.appendChild(grade);
        var em = CF.amostra(EMOJIS, np);
        var assinatura = em.slice().sort().join('|');
        if (assinatura === ultimoTabuleiro && em.length < EMOJIS.length) {
          var substitutas = EMOJIS.filter(function (e) { return em.indexOf(e) < 0; });
          em[CF.aleat(0, em.length - 1)] = CF.um(substitutas);
          assinatura = em.slice().sort().join('|');
        }
        ultimoTabuleiro = assinatura;
        CF.emb(em.concat(em)).forEach(function (e) {
          var b = CF.h('button', 'carta foc', '?', function () { virar(b); });
          b.setAttribute('data-par', e); grade.appendChild(b);
        });
        CF.focar(grade.firstChild);

        function virar(b) {
          if (trav || b.classList.contains('aberta') || b.classList.contains('achada')) return;
          b.classList.add('aberta'); b.textContent = b.getAttribute('data-par'); abertas.push(b);
          if (abertas.length < 2) return;
          var a = abertas[0], c = abertas[1]; abertas = [];
          if (a.getAttribute('data-par') === c.getAttribute('data-par')) {
            [a, c].forEach(function (x) { x.classList.remove('aberta'); x.classList.remove('foc'); x.classList.add('achada'); });
            achados++; CF.tom('ok');
            if (achados === np) { trav = true; CF.msg('Encontrou todos os pares! ' + CF.um(CF.ELOGIOS), 'ok'); J.concluir(erros <= np - 2, erros + 1, 2200); }
            else { CF.msg('Par encontrado!', 'ok'); var l = CF.focaveis(); if (l.length && l.indexOf(CF.foco) < 0) CF.focar(l[0]); }
          } else {
            erros++; trav = true; CF.tom('erro'); CF.msg('Não são iguais. Vamos tentar de novo.', 'atencao');
            CF.agendar(function () {
              [a, c].forEach(function (x) { x.classList.remove('aberta'); x.textContent = '?'; });
              trav = false; CF.msg('');
            }, 1500);
          }
        }
      } });
    }
  });
})();

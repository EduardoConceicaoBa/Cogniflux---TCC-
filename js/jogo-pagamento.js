/* Pagamentos — aprender a juntar valores.
   Passar do total NÃO pula o exercício: a nota é bloqueada com uma mensagem e a pessoa tenta de novo. */
(function () {
  var COR = { 2: '#2F6FDB', 5: '#8E44AD', 10: '#C0392B', 20: '#9A6B00', 50: '#7A4B1E', 100: '#2E7D6B' };
  // 10 níveis: notas disponíveis e faixa do valor da compra (o valor é sempre possível de formar)
  var NOTAS = [[5, 10], [2, 5, 10], [2, 5, 10], [2, 5, 10, 20], [2, 5, 10, 20], [2, 5, 10, 20, 50], [5, 10, 20, 50], [2, 5, 10, 20, 50], [2, 5, 10, 20, 50, 100], [2, 5, 10, 20, 50, 100]];
  var MIN = [5, 7, 12, 27, 34, 45, 60, 70, 90, 120], MAX = [20, 17, 22, 46, 63, 84, 105, 120, 160, 200];
  function sortearAlvo(n, notas, recentes) {
    var s = 0, t, k, j;
    for (t = 0; t < 40; t++) {
      s = 0; k = CF.aleat(n < 2 ? 1 : 2, 2 + (n >> 1));
      for (j = 0; j < k; j++) s += CF.um(notas);
      if (s >= MIN[n] && s <= MAX[n] && recentes.indexOf(s) < 0) break;
    }
    return s;
  }
  CF.registrar({
    id: 'pagamento', titulo: 'Pagamentos', icone: '💵', descricao: 'Junte o dinheiro certo.',
    intro: 'Escolha as notas até chegar ao valor da compra.',
    iniciar: function () {
      var alvosRecentes = [];
      CF.rodadas({ preparar: function (i, nivel, palco) {
        var J = CF.jogo, notas = NOTAS[nivel], alvo = sortearAlvo(nivel, notas, alvosRecentes);
        alvosRecentes.push(alvo); if (alvosRecentes.length > 3) alvosRecentes.shift();
        var soma = 0, erros = 0, trav = false, limpar;
        CF.instr('Junte as notas até chegar ao valor da compra.');
        var atual = CF.h('b', '', 'R$ 0');
        palco.appendChild(CF.h('div', 'painel-pag', [CF.h('div', 'valor alvo', ['Total da compra', CF.h('b', '', 'R$ ' + alvo)]), CF.h('div', 'valor', ['Você colocou', atual])]));
        var linha = CF.h('div', 'notas'); palco.appendChild(linha);
        notas.forEach(function (v) {
          var b = CF.h('button', 'nota foc', 'R$ ' + v, function () { somar(v); });
          b.style.background = COR[v]; linha.appendChild(b);
        });
        var acoes = CF.h('div', 'acoes'); palco.appendChild(acoes);
        limpar = CF.h('button', 'op foc', 'Limpar', function () { if (trav) return; soma = 0; mostrar(); CF.msg(''); });
        acoes.appendChild(limpar);
        CF.focar(linha.firstChild);

        function mostrar() { atual.textContent = 'R$ ' + soma; }
        function somar(v) {
          if (trav) return;
          if (soma + v > alvo) {            // bloqueia a nota que passa do total e deixa tentar de novo
            erros++; CF.tom('erro');
            CF.msg('Essa nota passa do total de R$ ' + alvo + '. Escolha uma menor ou toque em Limpar.', 'atencao');
            return;
          }
          soma += v; mostrar(); CF.msg('');
          if (soma === alvo) { trav = true; CF.tom('ok'); CF.msg('Pagamento certo! ' + CF.um(CF.ELOGIOS), 'ok'); J.concluir(erros === 0, erros + 1, 1700); return; }
          var cabe = notas.some(function (n) { return soma + n <= alvo; });
          if (!cabe) { erros++; CF.tom('erro'); CF.msg('Não dá para completar assim. Toque em Limpar e tente outra combinação.', 'atencao'); CF.focar(limpar); }
        }
      } });
    }
  });
})();

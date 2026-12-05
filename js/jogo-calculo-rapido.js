/* Cálculo Rápido — 10 níveis: somas pequenas -> subtrações -> tabuada -> divisão -> contas com dois passos.
   As alternativas erradas são "parecidas" com a certa. */
(function () {
  // [tipo, a mín, a máx, b mín, b máx, (limite da soma)] — tipos: + - x / (divisão exata) e (a×b+c) f (a+b−c)
  var NIVEIS = [
    [['+', 1, 8, 1, 9, 10]], [['+', 3, 12, 2, 9]], [['+', 4, 14, 2, 9], ['-', 8, 20, 2, 18]],
    [['+', 10, 35, 5, 25], ['-', 20, 60, 5, 55]], [['+', 20, 60, 10, 40], ['-', 40, 99, 10, 89]],
    [['+', 30, 70, 15, 40], ['-', 50, 99, 15, 80], ['x', 2, 5, 2, 5]], [['+', 30, 90, 20, 60], ['-', 50, 99, 20, 70], ['x', 2, 9, 2, 9]],
    [['x', 3, 9, 3, 9], ['/', 2, 5, 2, 9], ['-', 60, 99, 20, 80]], [['x', 3, 12, 3, 9], ['/', 2, 9, 3, 12], ['+', 40, 99, 30, 99]],
    [['e', 2, 9, 2, 9], ['f', 20, 70, 20, 60], ['x', 3, 12, 3, 9], ['/', 3, 9, 4, 12]]
  ];
  function conta(n) {
    var s = CF.um(NIVEIS[n]), t = s[0], a = CF.aleat(s[1], s[2]), b, c, res, txt, ex = [];
    if (t === '+') { b = CF.aleat(s[3], s[5] ? Math.min(s[4], s[5] - a) : s[4]); res = a + b; txt = a + ' + ' + b; }
    else if (t === '-') { b = CF.aleat(s[3], Math.min(s[4], a - 1)); res = a - b; txt = a + ' \u2212 ' + b; ex = [a + b]; }
    else if (t === 'x') { b = CF.aleat(s[3], s[4]); res = a * b; txt = a + ' \u00D7 ' + b; ex = [res + a, res - b]; }
    else if (t === '/') { b = CF.aleat(s[3], s[4]); res = b; txt = (a * b) + ' \u00F7 ' + a; ex = [b + a, b * 2, b - a]; }
    else if (t === 'e') { b = CF.aleat(s[3], s[4]); c = CF.aleat(2, 20); res = a * b + c; txt = a + ' \u00D7 ' + b + ' + ' + c; ex = [a * b - c, a * b, a + b + c]; }
    else { b = CF.aleat(s[3], s[4]); c = CF.aleat(2, a + b - 1); res = a + b - c; txt = a + ' + ' + b + ' \u2212 ' + c; ex = [a + b + c, a - b + c]; }
    return { res: res, txt: txt, ex: ex };
  }
  CF.registrar({
    id: 'calculo', titulo: 'Cálculo Rápido', icone: '➕', descricao: 'Contas simples.',
    intro: 'Resolva a conta e escolha o resultado.',
    iniciar: function () {
      CF.motorEscolha({ gerar: function (i, nivel) {
        var q = conta(nivel), res = q.res;
        var ops = CF.emb([res].concat(CF.proximos(res, CF.nops(nivel, 4), q.ex))).map(function (v) { return { texto: String(v), ok: v === res }; });
        return { instrucao: 'Quanto é?', destaque: CF.dest(null, q.txt + ' = ?'), opcoes: ops };
      } });
    }
  });
})();

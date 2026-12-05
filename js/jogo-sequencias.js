/* Qual número vem depois? — 10 níveis: de +1/+2 até Fibonacci, quadrados e diferenças crescentes */
(function () {
  function gerar(n) {
    var tipo = n < 4 ? 'a' : n === 4 ? 'd' : n === 5 ? 'l' : n === 6 ? 'c' : n === 7 ? 'q' : n === 8 ? 'f' : CF.um(['c', 'l', 'f', 'd', 'q']);
    var m = n < 3 ? 5 : n < 7 ? 6 : 7, t = [], k, p, q, a, b, desc, ini;   // m = termos no total (o último é a resposta)
    if (tipo === 'a') {                                                    // soma/subtrai sempre o mesmo número
      p = n === 0 ? CF.aleat(1, 2) : n === 1 ? CF.aleat(2, 5) : n === 2 ? CF.aleat(2, 7) : CF.aleat(3, 10);
      desc = n >= 2 && CF.chance(0.5); ini = desc ? CF.aleat(p * m + 3, p * m + 30) : CF.aleat(1, n < 2 ? 15 : 30);
      for (k = 0; k < m; k++) t.push(desc ? ini - p * k : ini + p * k);
    } else if (tipo === 'd') { a = CF.aleat(1, 5); for (k = 0; k < Math.min(m, 6); k++) t.push(a * Math.pow(2, k)); }                 // dobro
    else if (tipo === 'l') { p = CF.aleat(1, 5); q = CF.aleat(p + 1, 9); t.push(CF.aleat(1, 20)); for (k = 1; k < m; k++) t.push(t[k - 1] + (k % 2 ? p : q)); }  // alterna dois passos
    else if (tipo === 'c') { a = CF.aleat(1, 10); b = CF.aleat(1, 2); for (k = 0; k < m; k++) { t.push(a); a += b + k; } }                // diferença cresce
    else if (tipo === 'q') { a = CF.aleat(1, 5); for (k = 0; k < m; k++) t.push((a + k) * (a + k)); }                                      // quadrados
    else { t.push(CF.aleat(1, 4)); t.push(CF.aleat(1, 5)); for (k = 2; k < m; k++) t.push(t[k - 1] + t[k - 2]); }                           // soma dos dois anteriores
    return t;
  }
  CF.registrar({
    id: 'sequencias', titulo: 'Qual Número Vem Depois?', icone: '🔢', descricao: 'Qual número vem depois?',
    intro: 'Veja os números e descubra qual vem depois.',
    iniciar: function () {
      CF.motorEscolha({ gerar: function (i, nivel) {
        var t = gerar(nivel), res = t.pop(), d = t[t.length - 1] - t[t.length - 2];
        var nodos = t.map(function (x) { return CF.h('div', 'num', String(x)); });
        nodos.push(CF.h('div', 'num pergunta', '?'));
        var ops = CF.emb([res].concat(CF.proximos(res, CF.nops(nivel, 4), [res + d, res - d, res + 2 * d]))).map(function (v) { return { texto: String(v), ok: v === res }; });
        return { instrucao: 'Qual número vem depois?', destaque: CF.h('div', 'nums', nodos), opcoes: ops };
      } });
    }
  });
})();

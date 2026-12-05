/* Cor das Letras (Stroop) — escolha a COR das letras, não a palavra escrita.
   Gradual (10 níveis): começa com 3 cores e palavras que combinam com a cor; depois entram mais cores, só palavras em conflito
   e, nos níveis altos, às vezes pede-se a PALAVRA em vez da cor. */
(function () {
  var CORES = [{ n: 'Azul', hex: '#5BA8FF' }, { n: 'Vermelho', hex: '#FF6B6B' }, { n: 'Verde', hex: '#3DDC84' },
               { n: 'Amarelo', hex: '#FFD93D' }, { n: 'Roxo', hex: '#C792FF' }, { n: 'Laranja', hex: '#FF9F43' }];
  var ATIVAS = [3, 3, 4, 4, 5, 5, 5, 6, 6, 6], OPCOES = [3, 3, 3, 4, 4, 4, 5, 5, 5, 5], CONGRUENTE = [0.6, 0.35, 0.15, 0, 0, 0, 0, 0, 0, 0];
  CF.registrar({
    id: 'stroop', titulo: 'Cor das Letras', icone: '🌈', descricao: 'Qual é a cor das letras?',
    intro: 'Escolha a cor das LETRAS, não a palavra escrita.',
    iniciar: function () {
      CF.motorEscolha({ gerar: function (i, nivel) {
        var ativas = CORES.slice(0, ATIVAS[nivel]), n = OPCOES[nivel], tinta = CF.um(ativas);
        var palavra = CF.chance(CONGRUENTE[nivel]) ? tinta : CF.um(ativas.filter(function (c) { return c !== tinta; }));
        var pp = nivel >= 6 && palavra !== tinta && CF.chance(0.35);          // nível alto: pergunta qual palavra está escrita
        var alvo = pp ? palavra : tinta, outro = pp ? tinta : palavra;
        var resto = ativas.filter(function (c) { return c !== alvo && c !== outro; });
        var outras = outro !== alvo ? [outro].concat(CF.amostra(resto, n - 2)) : CF.amostra(resto, n - 1);
        var d = CF.h('div', 'stroop', palavra.n); d.style.color = tinta.hex;
        return { instrucao: pp ? 'Qual palavra está escrita?' : 'Qual é a cor das letras?', destaque: d,
                 opcoes: CF.emb([alvo].concat(outras)).map(function (c) { return { texto: c.n, ok: c === alvo }; }) };
      } });
    }
  });
})();

/* Sequência de Cores — cada cor aparece com o nome (não depende só da cor). Começa com 2 e chega a 7 cores. */
(function () {
  var POOL = [
    { id: 'azul', rot: 'Azul', cor: '#1F6FEB' }, { id: 'vermelho', rot: 'Vermelho', cor: '#E03131' }, { id: 'verde', rot: 'Verde', cor: '#2F9E44' },
    { id: 'amarelo', rot: 'Amarelo', cor: '#F2C200' }, { id: 'roxo', rot: 'Roxo', cor: '#7048E8' }, { id: 'laranja', rot: 'Laranja', cor: '#F08C00' },
    { id: 'rosa', rot: 'Rosa', cor: '#E64980' }, { id: 'marrom', rot: 'Marrom', cor: '#8B5E34' }
  ];
  CF.registrar({
    id: 'cores', titulo: 'Ordem das Cores', icone: '🎨', descricao: 'Lembre a ordem das cores.',
    intro: 'Veja as cores uma de cada vez e depois repita a ordem.',
    iniciar: function () {
      CF.motorSequencia({ inicio: 2, max: 7, tempoItem: 1900,
        nova: function (L) { return CF.amostra(POOL, L); }, opcoes: function (seq) { return CF.opcoesSeq(seq, POOL); } });
    }
  });
})();

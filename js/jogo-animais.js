/* Sequência de Animais — observe a ordem e repita (começa com 2 e chega a 7 animais) */
(function () {
  var POOL = [
    { id: 'cao', rot: 'Cão', emoji: '🐶' }, { id: 'gato', rot: 'Gato', emoji: '🐱' }, { id: 'passaro', rot: 'Pássaro', emoji: '🐦' },
    { id: 'coelho', rot: 'Coelho', emoji: '🐰' }, { id: 'cavalo', rot: 'Cavalo', emoji: '🐴' }, { id: 'vaca', rot: 'Vaca', emoji: '🐮' },
    { id: 'porco', rot: 'Porco', emoji: '🐷' }, { id: 'peixe', rot: 'Peixe', emoji: '🐟' }, { id: 'elefante', rot: 'Elefante', emoji: '🐘' }
  ];
  CF.registrar({
    id: 'animais', titulo: 'Ordem dos Animais', icone: '🐶', descricao: 'Lembre a ordem dos animais.',
    intro: 'Veja os animais um de cada vez e depois repita a ordem.',
    iniciar: function () {
      CF.motorSequencia({ inicio: 2, max: 7, tempoItem: 2000,
        nova: function (L) { return CF.amostra(POOL, L); }, opcoes: function (seq) { return CF.opcoesSeq(seq, POOL); } });
    }
  });
})();

/* Memória de Palavras — observe as palavras e repita a ordem (2 a 7 palavras, banco de 60 palavras) */
(function () {
  var PALAVRAS = ['Casa', 'Janela', 'Rio', 'Livro', 'Flores', 'Chuva', 'Praia', 'Mesa', 'Estrela', 'Ponte', 'Maçã', 'Caminho',
                  'Nuvem', 'Música', 'Jardim', 'Relógio', 'Café', 'Sapato', 'Carta', 'Montanha', 'Barco', 'Família', 'Festa', 'Escola',
                  'Gato', 'Lua', 'Sol', 'Pão', 'Leite', 'Cadeira', 'Porta', 'Chave', 'Jornal', 'Bola', 'Vento', 'Mar', 'Pedra', 'Folha',
                  'Sino', 'Vela', 'Prato', 'Copo', 'Cama', 'Banco', 'Rua', 'Cidade', 'Fogo', 'Água', 'Terra', 'Céu', 'Ouro', 'Prata',
                  'Tinta', 'Papel', 'Pente', 'Toalha', 'Bolo', 'Sopa', 'Trigo', 'Milho'];
  var POOL = PALAVRAS.map(function (w) { return { id: w, rot: w, palavra: true }; });
  CF.registrar({
    id: 'palavras', titulo: 'Memória de Palavras', icone: '📝', descricao: 'Lembre a ordem das palavras.',
    intro: 'Leia as palavras uma de cada vez e depois repita a ordem.',
    iniciar: function () {
      CF.motorSequencia({ inicio: 2, max: 7, tempoItem: 2300,
        nova: function (L) { return CF.amostra(POOL, L); }, opcoes: function (seq) { return CF.opcoesSeq(seq, POOL); } });
    }
  });
})();

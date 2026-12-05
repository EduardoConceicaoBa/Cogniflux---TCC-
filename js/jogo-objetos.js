/* Objetos da Casa — em que cômodo cada objeto fica? Banco ordenado do mais fácil ao mais difícil (o nível libera mais itens).
   Cada objeto tem o cômodo certo e, opcionalmente, outros cômodos também aceitáveis (que nunca aparecem como opção errada). */
(function () {
  var COMODOS = ['Cozinha', 'Quarto', 'Banheiro', 'Sala', 'Garagem', 'Jardim', 'Escritório'];
  var BANCO = [
    ['🛏️', 'Cama', 'Quarto'], ['🚿', 'Chuveiro', 'Banheiro'], ['🍳', 'Frigideira', 'Cozinha'], ['🛋️', 'Sofá', 'Sala'], ['🚗', 'Carro', 'Garagem'],
    ['🌻', 'Girassol', 'Jardim'], ['🚽', 'Vaso sanitário', 'Banheiro'], ['🍽️', 'Prato', 'Cozinha'], ['📺', 'Televisão', 'Sala', ['Quarto']], ['🛁', 'Banheira', 'Banheiro'],
    ['🍴', 'Talheres', 'Cozinha'], ['🥄', 'Colher', 'Cozinha'], ['🌳', 'Árvore', 'Jardim'], ['🔨', 'Martelo', 'Garagem'], ['👕', 'Camisa', 'Quarto'],
    ['🚲', 'Bicicleta', 'Garagem', ['Jardim']], ['🥛', 'Copo de leite', 'Cozinha'], ['🛠️', 'Ferramentas', 'Garagem'], ['🌷', 'Tulipa', 'Jardim'], ['🌹', 'Rosa', 'Jardim'],
    ['🔪', 'Faca', 'Cozinha'], ['🍞', 'Pão', 'Cozinha'], ['🧀', 'Queijo', 'Cozinha'], ['🍲', 'Panela de sopa', 'Cozinha'], ['🚰', 'Torneira', 'Banheiro', ['Cozinha']],
    ['🛀', 'Banho de banheira', 'Banheiro'], ['🛌', 'Dormir', 'Quarto'], ['👗', 'Vestido', 'Quarto'], ['👖', 'Calça', 'Quarto'], ['💻', 'Computador', 'Escritório', ['Sala', 'Quarto']],
    ['🖨️', 'Impressora', 'Escritório'], ['☕', 'Xícara de café', 'Cozinha', ['Sala']], ['⏰', 'Despertador', 'Quarto', ['Sala', 'Cozinha']], ['🔑', 'Chave do carro', 'Garagem', ['Sala']],
    ['🚙', 'Camionete', 'Garagem'], ['🏍️', 'Moto', 'Garagem'], ['🔧', 'Chave inglesa', 'Garagem'], ['🎹', 'Piano', 'Sala', ['Quarto']], ['🎸', 'Violão', 'Sala', ['Quarto']],
    ['🌸', 'Flor', 'Jardim'], ['🌿', 'Folhagem', 'Jardim'], ['🦋', 'Borboleta', 'Jardim'], ['🐝', 'Abelha', 'Jardim'], ['🖼️', 'Quadro', 'Sala', ['Quarto']],
    ['📚', 'Livros', 'Sala', ['Quarto', 'Escritório']], ['🕰️', 'Relógio de parede', 'Sala', ['Cozinha', 'Quarto']], ['🔦', 'Lanterna', 'Garagem', ['Sala', 'Quarto', 'Cozinha', 'Escritório']],
    ['📎', 'Clipe de papel', 'Escritório'], ['✏️', 'Lápis', 'Escritório', ['Sala', 'Quarto']], ['📁', 'Pasta de documentos', 'Escritório'], ['🖥️', 'Monitor', 'Escritório', ['Sala']],
    ['🎧', 'Fone de ouvido', 'Quarto', ['Sala', 'Escritório']], ['🍷', 'Taça de vinho', 'Cozinha', ['Sala']], ['🚜', 'Trator', 'Garagem', ['Jardim']],
    ['🏆', 'Troféu', 'Sala', ['Escritório', 'Quarto']], ['📞', 'Telefone', 'Sala', ['Escritório', 'Quarto', 'Cozinha']], ['🎄', 'Árvore de Natal', 'Sala'],
    ['🌴', 'Palmeira', 'Jardim'], ['🍄', 'Cogumelo', 'Jardim'], ['🌼', 'Margarida', 'Jardim'], ['🌺', 'Hibisco', 'Jardim'], ['👚', 'Blusa', 'Quarto']
  ];
  CF.registrar({
    id: 'objetos', titulo: 'Objetos da Casa', icone: '🏠', descricao: 'Onde fica cada coisa?',
    intro: 'Escolha o cômodo da casa onde cada objeto fica.',
    iniciar: function () {
      var hist = [];
      CF.motorEscolha({ gerar: function (i, nivel) {
        var it = CF.item(BANCO, nivel, hist), tambem = it[3] || [];
        var erradas = CF.amostra(COMODOS.filter(function (c) { return c !== it[2] && tambem.indexOf(c) < 0; }), CF.nops(nivel, 4));
        var ops = CF.emb([it[2]].concat(erradas)).map(function (c) { return { texto: c, ok: c === it[2] }; });
        return { instrucao: 'Onde fica este objeto?', destaque: CF.dest(it[0], it[1]), opcoes: ops };
      } });
    }
  });
})();

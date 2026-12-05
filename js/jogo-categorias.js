/* Encontre a Categoria — a que grupo cada item pertence? Itens de cada grupo ordenados do mais fácil ao mais difícil. */
(function () {
  var GRUPOS = {
    'Frutas': [['🍌', 'Banana'], ['🍎', 'Maçã'], ['🍇', 'Uva'], ['🍊', 'Laranja'], ['🍐', 'Pera'], ['🍓', 'Morango'], ['🍉', 'Melancia'], ['🍍', 'Abacaxi'], ['🍋', 'Limão'], ['🍑', 'Pêssego'], ['🍒', 'Cereja']],
    'Animais': [['🐶', 'Cachorro'], ['🐱', 'Gato'], ['🐰', 'Coelho'], ['🐴', 'Cavalo'], ['🐢', 'Tartaruga'], ['🦆', 'Pato'], ['🐮', 'Vaca'], ['🐷', 'Porco'], ['🐘', 'Elefante'], ['🐒', 'Macaco'], ['🦁', 'Leão']],
    'Roupas e acessórios': [['👕', 'Camiseta'], ['👖', 'Calça'], ['👗', 'Vestido'], ['👒', 'Chapéu'], ['👟', 'Tênis'], ['👔', 'Camisa social'], ['👜', 'Bolsa'], ['👙', 'Biquíni'], ['👓', 'Óculos'], ['👡', 'Sandália'], ['👢', 'Bota']],
    'Transportes': [['🚌', 'Ônibus'], ['🚲', 'Bicicleta'], ['⛵', 'Barco'], ['✈️', 'Avião'], ['🚆', 'Trem'], ['🚗', 'Carro'], ['🏍️', 'Moto'], ['🚁', 'Helicóptero'], ['🚕', 'Táxi'], ['🚚', 'Caminhão'], ['🚢', 'Navio']],
    'Utensílios de cozinha': [['🍳', 'Frigideira'], ['🥄', 'Colher'], ['🍽️', 'Prato'], ['🍴', 'Garfo'], ['🔪', 'Faca'], ['🍲', 'Panela'], ['🥂', 'Taças']],
    'Instrumentos musicais': [['🎸', 'Violão'], ['🎹', 'Piano'], ['🥁', 'Tambor'], ['🎻', 'Violino'], ['🎺', 'Trompete'], ['🎷', 'Saxofone']],
    'Bebidas': [['🥛', 'Leite'], ['☕', 'Café'], ['🍵', 'Chá'], ['💧', 'Água'], ['🍹', 'Suco'], ['🥤', 'Refrigerante'], ['🍺', 'Cerveja']],
    'Legumes e verduras': [['🥕', 'Cenoura'], ['🥔', 'Batata'], ['🍅', 'Tomate'], ['🌽', 'Milho'], ['🍆', 'Berinjela'], ['🥒', 'Pepino'], ['🌶️', 'Pimenta']],
    'Esportes': [['⚽', 'Bola de futebol'], ['🏀', 'Basquete'], ['🎾', 'Tênis'], ['🏐', 'Vôlei'], ['🏊', 'Natação'], ['🎳', 'Boliche'], ['🥊', 'Boxe']],
    'Material escolar': [['✏️', 'Lápis'], ['📓', 'Caderno'], ['📏', 'Régua'], ['✂️', 'Tesoura'], ['🖍️', 'Giz de cera'], ['📎', 'Clipe'], ['📚', 'Livros'], ['🎒', 'Mochila']],
    'Plantas e flores': [['🌻', 'Girassol'], ['🌹', 'Rosa'], ['🌷', 'Tulipa'], ['🌼', 'Margarida'], ['🌵', 'Cacto'], ['🌴', 'Palmeira'], ['🌳', 'Árvore'], ['🌺', 'Hibisco']],
    'Itens da casa': [['🛏️', 'Cama'], ['🛋️', 'Sofá'], ['🚽', 'Vaso sanitário'], ['📺', 'Televisão'], ['🚪', 'Porta'], ['🔑', 'Chave'], ['🕰️', 'Relógio de parede'], ['🖼️', 'Quadro']]
  };
  var NOMES = Object.keys(GRUPOS), TODOS = [], k;
  for (k = 0; k < 11; k++) NOMES.forEach(function (g) { if (GRUPOS[g][k]) TODOS.push({ em: GRUPOS[g][k][0], nome: GRUPOS[g][k][1], grupo: g }); });  // intercala: fácil -> difícil

  CF.registrar({
    id: 'categorias', titulo: 'Encontre o Grupo', icone: '🗂️', descricao: 'Qual é o grupo?',
    intro: 'Veja a figura e escolha o grupo a que ela pertence.',
    iniciar: function () {
      var hist = [];
      CF.motorEscolha({ gerar: function (i, nivel) {
        var it = CF.item(TODOS, nivel, hist);
        var outros = CF.amostra(NOMES.filter(function (g) { return g !== it.grupo; }), CF.nops(nivel, 4));
        return { instrucao: 'A que grupo isto pertence?', destaque: CF.dest(it.em, it.nome),
                 opcoes: CF.emb([it.grupo].concat(outros)).map(function (g) { return { texto: g, ok: g === it.grupo }; }) };
      } });
    }
  });
})();

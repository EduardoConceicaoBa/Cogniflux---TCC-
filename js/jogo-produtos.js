/* Lista de Compras — marque os 3 itens que combinam com o tema */
(function () {
  var TEMAS = [
    { tema: 'Café da manhã', alvos: [['🥛', 'Leite'], ['🍞', 'Pão'], ['🧀', 'Queijo'], ['🍯', 'Mel'], ['🍌', 'Banana'], ['☕', 'Café']] },
    { tema: 'Feira de frutas', alvos: [['🍌', 'Banana'], ['🍎', 'Maçã'], ['🍇', 'Uva'], ['🍊', 'Laranja'], ['🍐', 'Pera'], ['🍓', 'Morango']] },
    { tema: 'Lanche da tarde', alvos: [['🍪', 'Biscoito'], ['🍰', 'Bolo'], ['🍎', 'Maçã'], ['🍞', 'Pão'], ['🧀', 'Queijo'], ['☕', 'Café']] },
    { tema: 'Sopa de legumes', alvos: [['🥕', 'Cenoura'], ['🥔', 'Batata'], ['🍅', 'Tomate'], ['🌽', 'Milho'], ['🍆', 'Berinjela'], ['🍄', 'Cogumelo']] },
    { tema: 'Material escolar', alvos: [['✏️', 'Lápis'], ['📓', 'Caderno'], ['📏', 'Régua'], ['✂️', 'Tesoura'], ['🖍️', 'Giz de cera'], ['📎', 'Clipe']] },
    { tema: 'Sobremesas', alvos: [['🍰', 'Bolo'], ['🍦', 'Sorvete'], ['🍫', 'Chocolate'], ['🍮', 'Pudim'], ['🍓', 'Morango'], ['🍩', 'Rosquinha']] },
    { tema: 'Jardinagem', alvos: [['🌻', 'Girassol'], ['🌹', 'Rosa'], ['🌷', 'Tulipa'], ['🌱', 'Muda'], ['💧', 'Água'], ['🌳', 'Árvore']] },
    { tema: 'Churrasco', alvos: [['🍖', 'Carne'], ['🍗', 'Frango'], ['🌽', 'Milho'], ['🍞', 'Pão'], ['🍅', 'Tomate'], ['🥩', 'Bife']] },
    { tema: 'Dia de praia', alvos: [['👙', 'Biquíni'], ['🕶️', 'Óculos escuros'], ['⛱️', 'Guarda-sol'], ['🐚', 'Concha'], ['🍦', 'Sorvete'], ['🌊', 'Onda']] },
    { tema: 'Festa de aniversário', alvos: [['🎂', 'Bolo'], ['🎈', 'Balão'], ['🎁', 'Presente'], ['🎉', 'Confete'], ['🍬', 'Bala'], ['🎵', 'Música']] },
    { tema: 'Animais da fazenda', alvos: [['🐮', 'Vaca'], ['🐷', 'Porco'], ['🐔', 'Galinha'], ['🐴', 'Cavalo'], ['🐑', 'Ovelha'], ['🐐', 'Cabra']] },
    { tema: 'Dia de chuva', alvos: [['☔', 'Guarda-chuva'], ['👢', 'Bota'], ['🌧️', 'Nuvem de chuva'], ['💧', 'Gota'], ['⛈️', 'Tempestade'], ['🌈', 'Arco-íris']] },
    { tema: 'Escritório', alvos: [['💻', 'Computador'], ['🖨️', 'Impressora'], ['📎', 'Clipe'], ['✏️', 'Lápis'], ['📁', 'Pasta'], ['📅', 'Calendário']] },
    { tema: 'Viagem', alvos: [['✈️', 'Avião'], ['🎒', 'Mochila'], ['📷', 'Câmera'], ['🗺️', 'Mapa'], ['🎫', 'Ingresso'], ['🚌', 'Ônibus']] },
    { tema: 'Macarronada', alvos: [['🍝', 'Macarrão'], ['🍅', 'Tomate'], ['🧀', 'Queijo'], ['🌿', 'Manjericão'], ['🍲', 'Panela'], ['🍷', 'Taça']] },
    { tema: 'Oficina de ferramentas', alvos: [['🔨', 'Martelo'], ['🔧', 'Chave inglesa'], ['🔩', 'Parafuso'], ['⚙️', 'Engrenagem'], ['🔦', 'Lanterna'], ['🛠️', 'Ferramentas']] }
  ];
  var DISTRATORES = [['🔋', 'Pilha'], ['🔨', 'Martelo'], ['👟', 'Tênis'], ['🔑', 'Chave'], ['🚗', 'Carro'], ['📺', 'Televisão']];

  CF.registrar({
    id: 'produtos', titulo: 'Lista de Compras', icone: '🛒', descricao: 'Escolha o que combina.',
    intro: 'Marque os 3 itens que combinam com a lista.',
    iniciar: function () {
      var hist = [];
      CF.rodadas({ preparar: function (i, nivel, palco) {
        var J = CF.jogo, t = CF.item(TEMAS, nivel, hist), marcados = [], travado = false, btns = [];
        var nomes = t.alvos.map(function (a) { return a[1]; });
        var itens = CF.emb(
          CF.amostra(t.alvos, 3).map(function (a) { return { em: a[0], nome: a[1], ok: true }; }).concat(
          CF.amostra(DISTRATORES.filter(function (d) { return nomes.indexOf(d[1]) < 0; }), CF.nops(nivel, 4)).map(function (a) { return { em: a[0], nome: a[1], ok: false }; })));
        CF.instr('Marque os 3 itens que combinam com:');
        palco.appendChild(CF.dest(null, t.tema, 'pequeno'));
        var grade = CF.h('div', 'opcoes c' + (itens.length === 4 || itens.length === 7 ? 4 : 3)); palco.appendChild(grade);
        itens.forEach(function (it, k) {
          var b = CF.h('button', 'op foc item', [CF.h('span', 'em', it.em), CF.h('span', '', it.nome)], function () { alternar(k); });
          if (it.ok) b.setAttribute('data-ok', '1');
          btns.push(b); grade.appendChild(b);
        });
        CF.focar(btns[0]);

        function alternar(k) {
          if (travado) return;
          var pos = marcados.indexOf(k);
          if (pos >= 0) { marcados.splice(pos, 1); btns[k].classList.remove('marcado'); CF.msg(''); return; }
          if (marcados.length >= 3) { CF.msg('Já são 3. Toque em um item marcado para desmarcar.', 'atencao'); return; }
          marcados.push(k); btns[k].classList.add('marcado');
          if (marcados.length === 3) conferir();
        }
        function conferir() {
          var certo = marcados.every(function (k) { return itens[k].ok; });
          if (certo) { travado = true; CF.tom('ok'); CF.msg(CF.um(CF.ELOGIOS), 'ok'); J.concluir(J.tent === 0, J.tent + 1, 1500); return; }
          J.tent++; CF.tom('erro');
          if (J.tent >= 2) {
            travado = true;
            itens.forEach(function (it, k) { btns[k].classList.remove('marcado'); if (it.ok) btns[k].classList.add('certo'); });
            CF.msg('Estes são os que combinam. Vamos continuar!', 'atencao'); J.concluir(false, J.tent, 3000);
          } else CF.msg('Quase! Algum item não combina. Desmarque e troque.', 'atencao');
        }
      } });
    }
  });
})();

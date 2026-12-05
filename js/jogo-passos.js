/* Passos do Dia a Dia — coloque as etapas na ordem. Errar não reinicia: a etapa só não é aceita. */
(function () {
  var BANCO = [
    ['Preparar um café', ['Colocar água na chaleira', 'Colocar o pó no filtro', 'Passar a água quente', 'Servir na xícara']],
    ['Escovar os dentes', ['Pegar a escova de dentes', 'Colocar creme dental', 'Escovar os dentes', 'Enxaguar a boca']],
    ['Regar as plantas', ['Pegar o regador', 'Encher com água', 'Ir até a planta', 'Regar a terra']],
    ['Fazer ovo mexido', ['Quebrar os ovos na tigela', 'Bater com um garfo', 'Colocar na frigideira quente', 'Mexer até cozinhar']],
    ['Enviar uma carta', ['Escrever a mensagem', 'Colocar no envelope', 'Colocar o selo', 'Levar ao correio']],
    ['Tomar banho', ['Ligar o chuveiro', 'Entrar na água', 'Passar o sabonete', 'Se enxugar na toalha']],
    ['Lavar roupa', ['Separar as roupas por cor', 'Colocar na máquina', 'Adicionar o sabão', 'Ligar a máquina']],
    ['Fazer um sanduíche', ['Pegar duas fatias de pão', 'Passar a manteiga', 'Colocar o queijo', 'Fechar o sanduíche']],
    ['Varrer a sala', ['Pegar a vassoura', 'Varrer a sujeira', 'Juntar na pá', 'Jogar no lixo']],
    ['Fazer a cama', ['Esticar o lençol', 'Ajeitar os travesseiros', 'Colocar a colcha', 'Dobrar a coberta']],
    ['Preparar um chá', ['Aquecer a água', 'Colocar o sachê na xícara', 'Despejar a água quente', 'Retirar o sachê e servir']],
    ['Receber uma encomenda', ['Ouvir a campainha', 'Atender a porta', 'Conferir o pacote', 'Assinar o recebimento']],
    ['Cozinhar macarrão', ['Encher a panela com água', 'Esperar a água ferver', 'Colocar o macarrão', 'Escorrer e servir']],
    ['Preparar um suco', ['Escolher a fruta', 'Lavar e cortar a fruta', 'Bater com água no liquidificador', 'Servir no copo']],
    ['Fazer uma salada', ['Separar os ingredientes', 'Lavar as verduras', 'Cortar os ingredientes', 'Misturar e servir']],
    ['Lavar as mãos', ['Molhar as mãos', 'Passar sabonete', 'Esfregar as mãos', 'Enxaguar e secar']],
    ['Vestir uma camisa', ['Pegar uma camisa limpa', 'Abrir a camisa', 'Vestir os braços nas mangas', 'Abotoar a camisa']],
    ['Arrumar a mesa', ['Limpar a mesa', 'Colocar os pratos', 'Colocar os talheres', 'Colocar os copos']],
    ['Guardar as compras', ['Levar as sacolas para a cozinha', 'Retirar os produtos das sacolas', 'Guardar os alimentos', 'Guardar as sacolas vazias']],
    ['Fazer uma limonada', ['Lavar os limões', 'Espremer o suco', 'Misturar com água e açúcar', 'Servir em um copo']],
    ['Alimentar o animal de estimação', ['Pegar o alimento', 'Colocar a porção no pote', 'Colocar o pote no lugar de sempre', 'Guardar o alimento']],
    ['Arrumar uma mala', ['Separar as roupas', 'Dobrar as roupas', 'Colocar as roupas na mala', 'Fechar a mala']],
    ['Levar o lixo para fora', ['Fechar o saco de lixo', 'Levar o saco até a lixeira', 'Colocar o saco na lixeira', 'Lavar as mãos']],
    ['Preparar um achocolatado', ['Pegar um copo', 'Colocar o leite no copo', 'Adicionar o achocolatado', 'Misturar com uma colher']],
    ['Lavar a louça', ['Tirar os restos de comida', 'Ensaboar os pratos', 'Enxaguar com água', 'Deixar secar no escorredor']],
    ['Passar roupa', ['Ligar o ferro na tomada', 'Colocar a roupa na tábua', 'Passar o ferro na roupa', 'Desligar o ferro']],
    ['Fazer um bolo', ['Misturar os ingredientes', 'Colocar a massa na forma', 'Assar no forno', 'Esperar esfriar']],
    ['Plantar uma semente', ['Encher o vaso com terra', 'Fazer um buraco pequeno', 'Colocar a semente', 'Cobrir e regar']],
    ['Fazer pipoca', ['Colocar o milho na panela', 'Tampar e aquecer', 'Esperar o milho estourar', 'Servir na tigela']],
    ['Ligar para alguém', ['Pegar o telefone', 'Procurar o número', 'Ligar e esperar atender', 'Conversar']],
    ['Trocar uma lâmpada', ['Desligar a luz', 'Tirar a lâmpada queimada', 'Colocar a lâmpada nova', 'Ligar a luz']],
    ['Ir ao mercado', ['Fazer a lista de compras', 'Pegar a sacola', 'Escolher os produtos', 'Pagar no caixa']],
    ['Fazer uma vitamina', ['Lavar a banana', 'Cortar a fruta', 'Bater com leite', 'Servir no copo']],
    ['Pentear o cabelo', ['Pegar o pente', 'Molhar o cabelo', 'Pentear com cuidado', 'Guardar o pente']],
    ['Secar o cabelo', ['Pegar o secador', 'Ligar na tomada', 'Secar o cabelo', 'Desligar e guardar']],
    ['Atravessar a rua', ['Parar na calçada', 'Olhar para os dois lados', 'Esperar os carros pararem', 'Atravessar com calma']],
    ['Fazer o almoço', ['Escolher o cardápio', 'Separar os ingredientes', 'Cozinhar os alimentos', 'Servir o prato']],
    ['Ler um livro', ['Escolher o livro', 'Sentar em lugar confortável', 'Abrir na página certa', 'Ler com atenção']],
    ['Tomar café da manhã', ['Arrumar a mesa', 'Preparar o café', 'Sentar para comer', 'Lavar a xícara']],
    ['Sair de casa', ['Calçar os sapatos', 'Pegar a chave', 'Abrir a porta', 'Trancar a porta']]
  ];
  var TODOS = []; BANCO.forEach(function (r) { r[1].forEach(function (p) { TODOS.push(p); }); });

  CF.registrar({
    id: 'passos', titulo: 'Passos do Dia a Dia', icone: '☕', descricao: 'Coloque os passos em ordem.',
    intro: 'Escolha primeiro o que acontece primeiro.',
    iniciar: function () {
      var hist = [];
      CF.rodadas({ preparar: function (i, nivel, palco) {
        var J = CF.jogo, r = CF.item(BANCO, nivel, hist), passos = r[1], pos = 0, seguidosErrados = 0, travado = false, btns = [], usados = [];
        var extra = nivel >= 1 ? CF.amostra(TODOS.filter(function (p) { return passos.indexOf(p) < 0; }), Math.min(Math.ceil(nivel / 3), 3)) : [];
        CF.instr('O que vem primeiro?');
        palco.appendChild(CF.dest(null, r[0], 'pequeno'));
        var col = CF.h('div', 'opcoes c' + (extra.length > 0 ? '2 compacto' : 1)); palco.appendChild(col);
        CF.emb(passos.concat(extra)).forEach(function (txt) {
          var b = CF.h('button', 'op foc passo', [CF.h('span', 'num', ''), CF.h('span', '', txt)], function () { escolher(txt, b); });
          b.setAttribute('data-ord', String(passos.indexOf(txt)));
          btns.push(b); usados.push(false); col.appendChild(b);
        });
        CF.focar(btns[0]);

        function aceitar(k, n) {
          usados[k] = true; btns[k].classList.add('certo'); btns[k].classList.remove('foc'); btns[k].firstChild.textContent = n;
        }
        function liberar() {
          btns.forEach(function (b, k) { if (!usados[k]) { b.classList.remove('errado'); b.classList.add('foc'); } });
          var l = CF.focaveis(); if (l.length) CF.focar(l[0]);
        }
        function escolher(txt, b) {
          if (travado || b.classList.contains('certo') || b.classList.contains('errado')) return;
          var k = btns.indexOf(b);
          if (txt === passos[pos]) {
            aceitar(k, pos + 1); pos++; seguidosErrados = 0; CF.tom('ok'); CF.msg('');
            if (pos === passos.length) {
              travado = true; btns.forEach(function (x) { x.classList.remove('foc'); }); CF.focar(null);
              CF.msg(CF.um(CF.ELOGIOS), 'ok'); J.concluir(J.tent === 0, J.tent + 1, 1600);
            } else liberar();
            return;
          }
          J.tent++; seguidosErrados++; CF.tom('erro'); b.classList.add('errado'); b.classList.remove('foc');
          if (seguidosErrados >= 2) {               // ajuda: mostra a etapa certa e segue
            var kc = -1; btns.forEach(function (x, q) { if (!usados[q] && x.getAttribute('data-ord') === String(pos)) kc = q; });
            aceitar(kc, pos + 1); pos++; seguidosErrados = 0; CF.msg('Esta é a etapa certa. Vamos seguir!', 'atencao');
            if (pos === passos.length) { travado = true; btns.forEach(function (x) { x.classList.remove('foc'); }); CF.focar(null); J.concluir(false, J.tent, 2600); }
            else liberar();
          } else { CF.msg('Ainda não. O que vem agora?', 'atencao'); var l = CF.focaveis(); CF.focar(l.length ? l[0] : null); }
        }
      } });
    }
  });
})();

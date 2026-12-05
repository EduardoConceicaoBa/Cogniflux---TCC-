/* CogniFlux — ícones vetoriais (SVG) dos jogos: [desenho, cor1, cor2] */
(function () {
  CF.ICONES = {
    objetos: ["<path fill=\"#fff\" d=\"M24 6L4 23h6v17h28V23h6z\"/><rect x=\"20\" y=\"28\" width=\"8\" height=\"12\" fill=\"rgba(0,0,0,.25)\"/>", '#3a86d6', '#1f559c'],
    produtos: ["<path d=\"M4 8h6l5 22h22l5-16H13\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"19\" cy=\"38\" r=\"3.5\" fill=\"#fff\"/><circle cx=\"33\" cy=\"38\" r=\"3.5\" fill=\"#fff\"/>", '#e9972c', '#bf6a10'],
    categorias: ["<rect x=\"6\" y=\"6\" width=\"16\" height=\"16\" rx=\"4\" fill=\"#fff\"/><rect x=\"26\" y=\"6\" width=\"16\" height=\"16\" rx=\"4\" fill=\"#fff\" opacity=\".6\"/><rect x=\"6\" y=\"26\" width=\"16\" height=\"16\" rx=\"4\" fill=\"#fff\" opacity=\".6\"/><rect x=\"26\" y=\"26\" width=\"16\" height=\"16\" rx=\"4\" fill=\"#fff\"/>", '#27a971', '#13704a'],
    pares: ["<rect x=\"4\" y=\"9\" width=\"21\" height=\"30\" rx=\"4\" fill=\"#fff\"/><rect x=\"23\" y=\"9\" width=\"21\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"14.5\" cy=\"24\" r=\"5\" fill=\"rgba(0,0,0,.28)\"/>", '#8a63d9', '#533aa3'],
    passos: ["<path d=\"M6 13l4 4 7-8M6 26l4 4 7-8M6 39l4 4 7-8\" transform=\"translate(0 -4)\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 12h18M24 25h18M24 38h18\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".8\"/>", '#17a2a8', '#0d6b72'],
    pagamento: ["<rect x=\"3\" y=\"11\" width=\"42\" height=\"26\" rx=\"4\" fill=\"#fff\"/><circle cx=\"24\" cy=\"24\" r=\"7\" fill=\"rgba(0,0,0,.25)\"/><circle cx=\"10\" cy=\"24\" r=\"2.5\" fill=\"rgba(0,0,0,.25)\"/><circle cx=\"38\" cy=\"24\" r=\"2.5\" fill=\"rgba(0,0,0,.25)\"/>", '#4d9a3a', '#2c6a20'],
    calculo: ["<path d=\"M14 6v16M6 14h16M28 14h14M30 30l12 12M42 30L30 42M8 36h14M8 42h14\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/>", '#e0694f', '#b0402b'],
    sequencias: ["<rect x=\"5\" y=\"30\" width=\"9\" height=\"12\" rx=\"2\" fill=\"#fff\" opacity=\".6\"/><rect x=\"19\" y=\"20\" width=\"9\" height=\"22\" rx=\"2\" fill=\"#fff\" opacity=\".8\"/><rect x=\"33\" y=\"8\" width=\"9\" height=\"34\" rx=\"2\" fill=\"#fff\"/>", '#5470de', '#33429f'],
    animais: ["<ellipse cx=\"24\" cy=\"31\" rx=\"11\" ry=\"9\" fill=\"#fff\"/><ellipse cx=\"10\" cy=\"20\" rx=\"4.5\" ry=\"6\" fill=\"#fff\"/><ellipse cx=\"20\" cy=\"11\" rx=\"4.5\" ry=\"6\" fill=\"#fff\"/><ellipse cx=\"30\" cy=\"11\" rx=\"4.5\" ry=\"6\" fill=\"#fff\"/><ellipse cx=\"39\" cy=\"20\" rx=\"4.5\" ry=\"6\" fill=\"#fff\"/>", '#c9578f', '#92325f'],
    cores: ["<path d=\"M24 5C13 5 5 13 5 24s8 19 19 19c3 0 4-2 4-4 0-3 2-4 4-4h5c5 0 8-3 8-8C45 12 36 5 24 5z\" fill=\"#fff\"/><circle cx=\"15\" cy=\"22\" r=\"3.4\" fill=\"#E03131\"/><circle cx=\"24\" cy=\"14\" r=\"3.4\" fill=\"#F2C200\"/><circle cx=\"34\" cy=\"20\" r=\"3.4\" fill=\"#2F9E44\"/><circle cx=\"15\" cy=\"33\" r=\"3.4\" fill=\"#1F6FEB\"/>", '#d9558a', '#a02f5f'],
    palavras: ["<text x=\"24\" y=\"34\" font-size=\"26\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" font-family=\"Poppins,Arial,sans-serif\">Aa</text><path d=\"M8 40h32\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\" opacity=\".7\"/>", '#5b7a99', '#364f68'],
    stroop: ["<path d=\"M5 36a19 19 0 0 1 38 0\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" opacity=\".55\"/><path d=\"M12 36a12 12 0 0 1 24 0\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M19 36a5 5 0 0 1 10 0\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/>", '#e0a41f', '#b57b0a']
  };
  CF.tile = function (id, extra) {
    var d = CF.ICONES[id] || CF.ICONES.objetos, s = CF.h('span', 'tile' + (extra ? ' ' + extra : ''));
    s.style.background = 'linear-gradient(145deg,' + d[1] + ',' + d[2] + ')';
    s.innerHTML = '<svg viewBox="0 0 48 48">' + d[0] + '</svg>';
    return s;
  };
})();

const bancoStroopCores = [
    { nome: 'AZUL', hex: '#3b82f6' },
    { nome: 'VERMELHO', hex: '#ef4444' },
    { nome: 'VERDE', hex: '#10b981' },
    { nome: 'AMARELO', hex: '#eab308' },
    { nome: 'ROXO', hex: '#a855f7' },
    { nome: 'LARANJA', hex: '#f97316' },
    { nome: 'ROSA', hex: '#ec4899' },
    { nome: 'MARROM', hex: '#92400e' }
];

const TOTAL_EXERCICIOS_STROOP = 40;
let exerciciosStroop = [];
let indiceStroop = 0;
let stroopRespostaBloqueada = false;

function carregarJogoStroop() {
    exerciciosStroop = embaralharArray(bancoStroopCores.flatMap(textoObj =>
        bancoStroopCores.filter(corObj => corObj.nome !== textoObj.nome).map(corObj => ({
            palavraTexto: textoObj.nome,
            corHexTinta: corObj.hex,
            respostaCorreta: corObj.nome
        }))
    )).slice(0, TOTAL_EXERCICIOS_STROOP);

    indiceStroop = 0;
    pontuacaoGlobal = 0;
    exibirHUD(`1/${TOTAL_EXERCICIOS_STROOP}`);
    iniciarTimerGlobal();
    renderizarStroop();
}

function renderizarStroop() {
    if (indiceStroop >= TOTAL_EXERCICIOS_STROOP) {
        finalizarJogoStroop();
        return;
    }

    stroopRespostaBloqueada = false;
    atualizarHUD(pontuacaoGlobal, `${indiceStroop + 1}/${TOTAL_EXERCICIOS_STROOP}`);
    const atual = exerciciosStroop[indiceStroop];
    const opcoesStroop = embaralharArray([
        atual.respostaCorreta,
        ...embaralharArray(bancoStroopCores
            .filter(cor => cor.nome !== atual.respostaCorreta)
            .map(cor => cor.nome))
            .slice(0, 4)
    ]);
    const container = document.getElementById('conteudo-jogo');

    container.innerHTML = `
        <div style="text-align: center;">
            <p style="font-size: 1.3rem;">Escolha a <strong>cor da tinta</strong> com que a palavra está escrita. Ignore o significado da palavra. Use uma opção ou as teclas 1 a 5:</p>
            
            <h1 style="font-size: 4.5rem; color: ${atual.corHexTinta}; margin: 2rem 0; font-weight: 900;">${atual.palavraTexto}</h1>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; max-width: 500px; margin: 0 auto;">
                ${opcoesStroop.map((nomeCor, index) => {
                    const cor = bancoStroopCores.find(item => item.nome === nomeCor);
                    return `
                    <button class="opcao-btn" onclick="checarStroop('${nomeCor}')">
                        <span class="numero-atrib" style="background:${cor.hex};">${index + 1}</span> <span>${nomeCor}</span>
                    </button>
                `;
                }).join('')}
            </div>

            <p id="feedback-stroop" role="status" aria-live="polite" aria-atomic="true" style="font-size: 1.4rem; font-weight: bold; margin-top: 1.5rem; min-height: 40px;"></p>
        </div>
    `;

    window.onkeydown = function(e) {
        const index = Number(e.key) - 1;
        if (index >= 0 && index < opcoesStroop.length) {
            checarStroop(opcoesStroop[index]);
        }
    };
}

function checarStroop(opcaoFormatada) {
    if (stroopRespostaBloqueada) return;
    const atual = exerciciosStroop[indiceStroop];
    const feedback = document.getElementById('feedback-stroop');

    if (opcaoFormatada === atual.respostaCorreta) {
        stroopRespostaBloqueada = true;
        pontuacaoGlobal += 100;
        atualizarHUD(pontuacaoGlobal);
        feedback.innerText = "🎉 Acertou a Cor da Tinta (+100 pts)!";
        feedback.style.color = "#10b981";
        window.onkeydown = null;
        agendarTimeoutJogo(() => {
            indiceStroop++;
            renderizarStroop();
        }, 1200);
    } else {
        feedback.innerText = "❌ Lembre-se: aperte o botão da cor da TINTA!";
        feedback.style.color = "#ef4444";
    }
}

function finalizarJogoStroop() {
    pararTimerGlobal();
    const container = document.getElementById('conteudo-jogo');
    container.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <h2>🎉 Excelente! Concluiu os ${TOTAL_EXERCICIOS_STROOP} Exercícios Stroop!</h2>
            <p style="font-size: 1.5rem; margin: 1.5rem 0;">Pontuação Total: <strong>${pontuacaoGlobal} pts</strong></p>
            <p style="font-size: 1.3rem; margin-bottom: 2rem;">Tempo Total: <strong>${tempoSegundos} segundos</strong></p>
            <button onclick="carregarJogoStroop()" style="padding: 1rem 2rem; font-size: 1.2rem; background-color: #0d9488; color: white; border: none; border-radius: 12px; cursor: pointer;">
                Jogar Novamente
            </button>
        </div>
    `;
}
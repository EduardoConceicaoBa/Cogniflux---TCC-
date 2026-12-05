const listaAnimaisBase = [
    { nome: "Cão", emoji: "🐶" },
    { nome: "Gato", emoji: "🐱" },
    { nome: "Pássaro", emoji: "🐦" },
    { nome: "Coelho", emoji: "🐰" },
    { nome: "Cavalo", emoji: "🐴" }
];

const sequenciasAnimaisAdicionais = [
    ["Cão", "Cão", "Gato", "Pássaro"],
    ["Gato", "Gato", "Coelho", "Cão"],
    ["Pássaro", "Pássaro", "Cão", "Coelho"],
    ["Coelho", "Coelho", "Gato", "Pássaro"],
    ["Cão", "Gato", "Cão", "Pássaro"],
    ["Gato", "Cão", "Gato", "Coelho"],
    ["Pássaro", "Cão", "Pássaro", "Gato"],
    ["Coelho", "Gato", "Coelho", "Cão"],
    ["Cão", "Pássaro", "Gato", "Gato"],
    ["Gato", "Coelho", "Cão", "Cão"],
    ["Pássaro", "Gato", "Coelho", "Coelho"],
    ["Coelho", "Pássaro", "Cão", "Cão"],
    ["Cão", "Coelho", "Pássaro", "Pássaro"],
    ["Gato", "Pássaro", "Cão", "Cão"],
    ["Pássaro", "Coelho", "Gato", "Gato"],
    ["Coelho", "Cão", "Pássaro", "Pássaro"],
    ["Cão", "Gato", "Coelho", "Cão"],
    ["Gato", "Pássaro", "Coelho", "Gato"],
    ["Pássaro", "Cão", "Gato", "Pássaro"],
    ["Coelho", "Gato", "Cão", "Coelho"]
].map(sequencia => sequencia.map(nome => listaAnimaisBase.find(animal => animal.nome === nome)));

const TOTAL_EXERCICIOS_ANIMAIS = 30;
let nivelAnimaisAtual = 0;
let sequenciaAnimaisExibida = [];
let sequenciaAnimaisUsuario = [];
let sequenciasAnimaisSessao = [];
let animaisRespostaBloqueada = false;

function gerarPermutacoesAnimais(restantes, sequencia = []) {
    if (restantes.length === 0) return [sequencia];
    return restantes.flatMap((animal, indice) => gerarPermutacoesAnimais(
        [...restantes.slice(0, indice), ...restantes.slice(indice + 1)],
        [...sequencia, animal]
    ));
}

function carregarJogoAnimais() {
    nivelAnimaisAtual = 0;
    sequenciasAnimaisSessao = embaralharArray([
        ...gerarPermutacoesAnimais(listaAnimaisBase),
        ...sequenciasAnimaisAdicionais
    ]).slice(0, TOTAL_EXERCICIOS_ANIMAIS);
    pontuacaoGlobal = 0;
    exibirHUD(`1/${TOTAL_EXERCICIOS_ANIMAIS}`);
    iniciarTimerGlobal();
    novoJogoAnimais();
}

function novoJogoAnimais() {
    if (nivelAnimaisAtual >= TOTAL_EXERCICIOS_ANIMAIS) {
        finalizarJogoAnimais();
        return;
    }

    window.onkeydown = null;
    animaisRespostaBloqueada = false;
    sequenciaAnimaisExibida = sequenciasAnimaisSessao[nivelAnimaisAtual];
    sequenciaAnimaisUsuario = [];
    atualizarHUD(pontuacaoGlobal, `${nivelAnimaisAtual + 1}/${TOTAL_EXERCICIOS_ANIMAIS}`);
    
    const container = document.getElementById('conteudo-jogo');
    container.innerHTML = `
        <div style="text-align: center;">
            <p style="font-size: 1.4rem;">Observe os animais na ordem em que aparecem; depois, selecione essa mesma ordem:</p>
            <div id="display-animais" style="font-size: 4rem; height: 100px; margin: 1.5rem 0; display: flex; justify-content: center; align-items: center; gap: 1rem;"></div>
            <p id="instrucao-animais" style="font-size: 1.2rem; color: #d1d5db; min-height: 30px;"></p>
            
            <div id="grid-resposta-animais" class="hidden" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; max-width: 500px; margin: 1rem auto;">
                ${listaAnimaisBase.map((a, index) => `
                    <button class="opcao-btn" onclick="selecionarAnimal('${a.nome}')">
                        <span class="numero-atrib">${index + 1}</span>
                        <span>${a.emoji}${a.nome}</span>
                    </button>
                `).join('')}
            </div>

            <p id="feedback-animais" role="status" aria-live="polite" aria-atomic="true" style="font-size: 1.4rem; font-weight: bold; margin-top: 1.5rem; min-height: 40px;"></p>
        </div>
    `;

    exibirSequenciaAnimais();
}

function exibirSequenciaAnimais() {
    const display = document.getElementById('display-animais');
    const instrucao = document.getElementById('instrucao-animais');
    instrucao.innerText = "Preste bem atenção na ordem...";

    agendarTimeoutJogo(() => {
        let i = 0;
        const interval = agendarIntervaloJogo(() => {
            if (i < sequenciaAnimaisExibida.length) {
                display.innerText = sequenciaAnimaisExibida[i].emoji;
                i++;
            } else {
                clearInterval(interval);
                tarefasJogoPendentes.delete(interval);
                agendarTimeoutJogo(() => {
                    display.innerText = Array(sequenciaAnimaisExibida.length).fill("❓").join(" ");
                    instrucao.innerText = "Agora selecione os animais na ordem em que apareceram:";
                    document.getElementById('grid-resposta-animais').classList.remove('hidden');
                    
                    window.onkeydown = function(e) {
                        if (e.key >= '1' && e.key <= '5') {
                            const index = parseInt(e.key) - 1;
                            if (listaAnimaisBase[index]) {
                                selecionarAnimal(listaAnimaisBase[index].nome);
                            }
                        }
                    };
                }, 800);
            }
        }, 1100);
    }, 500);
}

function selecionarAnimal(nome) {
    if (animaisRespostaBloqueada) return;
    sequenciaAnimaisUsuario.push(nome);
    const indexAtual = sequenciaAnimaisUsuario.length - 1;

    if (sequenciaAnimaisUsuario[indexAtual] !== sequenciaAnimaisExibida[indexAtual].nome) {
        animaisRespostaBloqueada = true;
        const feedback = document.getElementById('feedback-animais');
        feedback.innerText = "❌ Ordem incorreta! Tente esta rodada novamente.";
        feedback.style.color = "#ef4444";
        window.onkeydown = null;
        agendarTimeoutJogo(novoJogoAnimais, 2000);
        return;
    }

    if (sequenciaAnimaisUsuario.length === sequenciaAnimaisExibida.length) {
        animaisRespostaBloqueada = true;
        pontuacaoGlobal += 100;
        atualizarHUD(pontuacaoGlobal);
        const feedback = document.getElementById('feedback-animais');
        feedback.innerText = "🎉 Sensacional! Sequência memorizada (+100 pts)!";
        feedback.style.color = "#10b981";
        window.onkeydown = null;
        agendarTimeoutJogo(() => {
            nivelAnimaisAtual++;
            novoJogoAnimais();
        }, 2000);
    }
}

function finalizarJogoAnimais() {
    pararTimerGlobal();
    const container = document.getElementById('conteudo-jogo');
    container.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <h2>🎉 Parabéns! Você completou os ${TOTAL_EXERCICIOS_ANIMAIS} exercícios de memória!</h2>
            <p style="font-size: 1.5rem; margin: 1.5rem 0;">Pontuação Total: <strong>${pontuacaoGlobal} pts</strong></p>
            <p style="font-size: 1.3rem; margin-bottom: 2rem;">Tempo Total: <strong>${tempoSegundos} segundos</strong></p>
            <button onclick="carregarJogoAnimais()" style="padding: 1rem 2rem; font-size: 1.2rem; background-color: #0d9488; color: white; border: none; border-radius: 12px; cursor: pointer;">
                Jogar Novamente
            </button>
        </div>
    `;
}
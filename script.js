// ================================
// VIVER BEM - ACESSIBILIDADE
// ================================

// Tamanho inicial da fonte
let tamanhoFonte = 20;


// ================================
// 🔊 LER TODA A PÁGINA
// ================================
function lerPagina() {

    // Para qualquer leitura anterior
    window.speechSynthesis.cancel();

    const texto = document.body.innerText;

    const fala = new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";
    fala.rate = 0.9;
    fala.pitch = 1;

    window.speechSynthesis.speak(fala);
}


// ================================
// ⏹️ PARAR ÁUDIO
// ================================
function pararLeitura() {
    window.speechSynthesis.cancel();
}


// ================================
// 🔊 LER TEXTO DO CARD
// ================================
function lerTexto(botao) {

    // Para uma leitura anterior
    window.speechSynthesis.cancel();

    // Pega o conteúdo do elemento onde está o botão
    const elemento = botao.parentElement;

    // Faz uma cópia para não alterar a página
    const copia = elemento.cloneNode(true);

    // Remove os botões da cópia
    const botoes = copia.querySelectorAll("button");

    botoes.forEach(function(botao) {
        botao.remove();
    });

    // Pega somente o texto
    const texto = copia.innerText;

    const fala = new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";
    fala.rate = 0.9;
    fala.pitch = 1;

    window.speechSynthesis.speak(fala);
}


// ================================
// 🔠 AUMENTAR TEXTO
// ================================
function aumentarFonte() {

    if (tamanhoFonte < 32) {
        tamanhoFonte += 2;
    }

    document.body.style.fontSize = tamanhoFonte + "px";
}


// ================================
// 🔡 DIMINUIR TEXTO
// ================================
function diminuirFonte() {

    if (tamanhoFonte > 14) {
        tamanhoFonte -= 2;
    }

    document.body.style.fontSize = tamanhoFonte + "px";
}


// ================================
// 🌓 ALTO CONTRASTE
// ================================
function altoContraste() {

    document.body.classList.toggle("contraste");
}
const perguntas = [
    {
        pergunta: "Qual é a principal função da insulina no organismo?",

        alternativas: [
            "Aumentar a pressão arterial",
            "Ajudar a glicose a entrar nas células",
            "Impedir a digestão dos alimentos",
            "Eliminar todas as gorduras do sangue"
        ],

        correta: 1,

        explicacao: "A insulina é um hormônio produzido pelo pâncreas que ajuda a glicose a entrar nas células para ser utilizada como fonte de energia."
    },

      {
        pergunta: "Qual destes hábitos ajuda a reduzir o risco de diabetes tipo 2?",

        alternativas: [
            "Pular todas as refeições",
            "Eliminar todos os carboidratos",
            "Praticar atividades físicas regularmente",
            "Consumir apenas alimentos diet"
        ],

        correta: 2,

        explicacao: "A atividade física regular melhora a sensibilidade à insulina e, junto com uma alimentação equilibrada, ajuda a reduzir o risco de diabetes tipo 2."
    },

    {
        pergunta: "Qual conjunto de sintomas pode indicar diabetes?",

        alternativas: [
            "Sede excessiva e vontade frequente de urinar",
            "Espirros e congestão nasal",
            "Dor de ouvido e tosse",
            "Coceira no nariz e rouquidão"
        ],

        correta: 0,

        explicacao: "Sede excessiva e aumento da frequência urinária podem estar relacionados à glicose elevada no sangue. Algumas pessoas, porém, não apresentam sintomas."
    },

    {
        pergunta: "Uma pessoa sem sintomas pode ter diabetes tipo 2?",

        alternativas: [
            "Não, os sintomas sempre aparecem",
            "Somente se tiver mais de 60 anos",
            "Somente se consumir muito açúcar",
            "Sim, a doença pode ser silenciosa"
        ],

        correta: 3,

        explicacao: "O diabetes tipo 2 pode se desenvolver sem sintomas perceptíveis. A avaliação profissional e os exames são importantes para o diagnóstico."
    },

    {
        pergunta: "Qual é uma característica do diabetes tipo 1?",

        alternativas: [
            "É causado exclusivamente pela alimentação",
            "Envolve a destruição das células produtoras de insulina",
            "Pode ser evitado apenas com exercícios",
            "Ocorre exclusivamente em crianças"
        ],

        correta: 1,

        explicacao: "No diabetes tipo 1, geralmente uma reação autoimune destrói as células produtoras de insulina. Ele pode surgir em diferentes idades e exige tratamento com insulina."
    },

    {
        pergunta: "Qual é a maneira adequada de investigar uma suspeita de diabetes?",

        alternativas: [
            "Observar apenas o peso corporal",
            "Realizar um teste de conhecimentos",
            "Procurar um profissional de saúde e realizar exames",
            "Retirar o açúcar da alimentação por uma semana"
        ],

        correta: 2,

        explicacao: "O diagnóstico depende de exames apropriados, como glicemia e hemoglobina glicada, interpretados conforme critérios clínicos por profissionais de saúde."
    }    
];

const elementoPergunta = document.querySelector("#quiz-pergunta");
const elementoAlternativas = document.querySelector("#quiz-alternativas");
const contador = document.querySelector("#quiz-contador");
const acertos = document.querySelector("#quiz-acertos");
const barra = document.querySelector("#quiz-barra");
const progresso = document.querySelector(".quiz-progresso");
const feedback = document.querySelector("#quiz-feedback");
const feedbackTitulo = document.querySelector("#quiz-feedback-titulo");
const explicacao = document.querySelector("#quiz-explicacao");
const botaoProximo = document.querySelector("#quiz-proximo");
const botaoReiniciar = document.querySelector("#quiz-reiniciar");
const conteudo = document.querySelector("#quiz-conteudo");
const resultado = document.querySelector("#quiz-resultado");
const nota = document.querySelector("#quiz-nota");
const mensagem = document.querySelector("#quiz-mensagem");

let perguntaAtual = 0;
let pontuacao = 0;
let respondeu = false;

const letras = ["A", "B", "C", "D"];

function mostrarPergunta() {
    respondeu = false;

    const pergunta = perguntas[perguntaAtual];

    // Atualiza a pergunta
    elementoPergunta.textContent = pergunta.pergunta;

    // Atualiza o contador
    contador.textContent = `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

    // Atualiza os acertos
    acertos.textContent = `${pontuacao} acertos`;

    // Limpa as alternativas anteriores
    elementoAlternativas.innerHTML = "";

    // Esconde o feedback anterior
    feedback.hidden = true;
    feedback.className = "quiz-feedback";

    // Desabilita o botão de avançar
    botaoProximo.disabled = true;

    // Atualiza a barra de progresso
    atualizarProgresso(perguntaAtual);

    // Cria as alternativas
    pergunta.alternativas.forEach((alternativa, indice) => {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.classList.add("quiz-alternativa");

        botao.innerHTML = `
            <span class= "quiz-letra">
                ${letras[indice]}
            </span>

            <span class="quiz-texto-alternativa">
                ${alternativa}
            </span>
        `;

        botao.addEventListener("click", () => {
            verificarResposta(indice);
        });

        elementoAlternativas.appendChild(botao);
    });

     // Atualiza o texto do botão
    if (perguntaAtual === perguntas.length - 1) {

        botaoProximo.innerHTML = `
            Ver resultado
            <i class="fa-solid fa-flag-checkered"></i>
        `;

    } else {

        botaoProximo.innerHTML = `
            Próxima pergunta
            <i class="fa-solid fa-arrow-right"></i>
        `;

    }
}

function verificarResposta(indiceSelecionado) {

    if (respondeu) {
        return;
    }

    respondeu = true;

    const pergunta = perguntas[perguntaAtual];

    const botoes = elementoAlternativas.querySelectorAll(
        ".quiz-alternativa"
    );

    // Verifica se o usuário acertou
    const acertou = indiceSelecionado === pergunta.correta;

    // Percorre todas as alternativas
    botoes.forEach((botao, indice) => {

        botao.disabled = true;

        // Destaca a alternativa correta
        if (indice === pergunta.correta) {

            botao.classList.add("correta");

            botao.innerHTML += `
                <i class="fa-solid fa-circle-check quiz-icone-resposta"
                   aria-label="Resposta correta"></i>
            `;

        }

        // Destaca a alternativa errada selecionada
        else if (indice === indiceSelecionado) {

            botao.classList.add("incorreta");

            botao.innerHTML += `
                <i class="fa-solid fa-circle-xmark quiz-icone-resposta"
                   aria-label="Resposta incorreta"></i>
            `;

        }

    });

    // Feedback da resposta
    if (acertou) {

        pontuacao++;

        feedback.classList.add("acertou");

        feedbackTitulo.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Resposta correta!
        `;

    } else {

        feedback.classList.add("errou");

        feedbackTitulo.innerHTML = `
            <i class="fa-solid fa-lightbulb"></i>
            Não foi dessa vez!
        `;

    }

    // Exibe a explicação
    explicacao.textContent = pergunta.explicacao;

    feedback.hidden = false;

    // Atualiza a pontuação
    acertos.textContent = `${pontuacao} acertos`;

    // Atualiza a barra de progresso
    atualizarProgresso(perguntaAtual + 1);

    // Libera o botão para avançar
    botaoProximo.disabled = false;

}

function atualizarProgresso(quantidadeRespondida) {
    const porcentagem = (quantidadeRespondida / perguntas.length) * 100;

    barra.style.width = `${porcentagem}%`;

    progresso.setAttribute("aria-valuenow", Math.round(porcentagem));
}

function proximaPergunta() {

    if (!respondeu) {
        return;
    }

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {

        mostrarPergunta();

        elementoPergunta.focus();

    } else {

        mostrarResultado();

    }

}

function mostrarResultado() {
    conteudo.hidden = true;
    resultado.hidden = false;

    nota.textContent = `${pontuacao}/${perguntas.length}`;

    const porcentagem = (pontuacao / perguntas.length) * 100;

    if (porcentagem === 100) {
        mensagem.textContent = "Parabéns! Você demonstrou excelentes conhecimentos sobre diabetes."
    } else if (porcentagem >= 70) {
        mensagem.textContent = "Muito bem! Você possui bons conhecimentos sobre diabetes. Continue aprendendo!";
    } else if (porcentagem >= 50) {
        mensagem.textContent = "Bom trabalho! Continue explorando as informações do nosso site para ampliar seus conhecimentos.";
    } else {
        mensagem.textContent = "Sempre há algo novo para aprender! Explore nossos conteúdos e tente novamente.";
    }

    resultado.querySelector("h3").focus();
}

function reiniciarQuiz() {

    perguntaAtual = 0;
    pontuacao = 0;
    respondeu = false;

    resultado.hidden = true;
    conteudo.hidden = false;

    mostrarPergunta();

    elementoPergunta.focus();

}

botaoProximo.addEventListener("click", proximaPergunta);

botaoReiniciar.addEventListener("click", reiniciarQuiz);

// Inicia o quiz ao carregar a página
mostrarPergunta();
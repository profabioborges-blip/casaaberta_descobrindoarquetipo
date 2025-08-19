document.addEventListener('DOMContentLoaded', () => {
    const quizSection = document.getElementById('quiz-section');
    const resultsSection = document.getElementById('results-section');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const archetypeScoresBody = document.getElementById('archetype-scores-body');
    const predominantArchetypeDisplay = document.getElementById('predominantArchetype');
    const secondaryArchetypeDisplay = document.getElementById('secondaryArchetype');
    const resetBtn = document.getElementById('reset-btn');

    let currentQuestionIndex = 0;
    const userAnswers = []; // Armazena a opção selecionada para cada pergunta (índice da opção)

    // Definição dos arquétipos e suas pontuações iniciais
    const archetypeScores = {
        "Herói": 0,
        "Mago": 0,
        "Bobo da Corte": 0,
        "Inocente": 0,
        "Amante": 0,
        "Cuidador": 0,
        "Rebelde": 0,
        "Criador": 0,
        "Explorador": 0,
        "Governante": 0,
        "Cara Comum": 0
    };

    // Dados do Quiz: Perguntas, Opções e Mapeamento para Arquétipos (mantido o mesmo)
    const quizData = [
        {
            question: "1. Qual é a missão da sua marca?",
            options: [
                { text: "A) Inspirar e motivar", archetypes: ["Herói", "Mago"] },
                { text: "B) Alegria e diversão", archetypes: ["Bobo da Corte", "Inocente"] },
                { text: "C) Acolher e cuidar", archetypes: ["Amante", "Cuidador"] },
                { text: "D) Inovar e quebrar padrões", archetypes: ["Rebelde", "Criador"] }
            ]
        },
        {
            question: "2. O que sua marca mais valoriza?",
            options: [
                { text: "Liberdade", archetypes: ["Explorador", "Rebelde"] },
                { text: "Segurança", archetypes: ["Governante", "Cuidador"] },
                { text: "Imaginação", archetypes: ["Criador", "Mago"] },
                { text: "Simplicidade", archetypes: ["Inocente", "Cara Comum"] }
            ]
        },
        {
            question: "3. Se sua marca fosse uma pessoa, como seria descrita?",
            options: [
                { text: "Um líder visionário", archetypes: ["Governante", "Mago"] },
                { text: "Um amigo próximo", archetypes: ["Cara Comum", "Amante"] },
                { text: "Um aventureiro", archetypes: ["Explorador", "Rebelde"] },
                { text: "Um otimista contagiante", archetypes: ["Inocente", "Bobo da Corte"] }
            ]
        },
        {
            question: "4. Como sua marca se comunica com o público?",
            options: [
                { text: "Com autoridade e inspiração", archetypes: ["Herói", "Governante"] },
                { text: "Com humor e leveza", archetypes: ["Bobo da Corte", "Inocente"] },
                { text: "Com afeto e proximidade", archetypes: ["Amante", "Cuidador"] },
                { text: "De forma ousada e criativa", archetypes: ["Rebelde", "Criador"] }
            ]
        },
        {
            question: "5. O que sua marca busca gerar nas pessoas?",
            options: [
                { text: "Confiança e superação", archetypes: ["Herói", "Mago"] },
                { text: "Alegria e entusiasmo", archetypes: ["Bobo da Corte", "Inocente"] },
                { text: "Amor e acolhimento", archetypes: ["Amante", "Cuidador"] },
                { text: "Reflexão e inovação", archetypes: ["Rebelde", "Criador"] }
            ]
        },
        {
            question: "6. Qual sentimento define melhor sua marca?",
            options: [
                { text: "Coragem", archetypes: ["Herói"] },
                { text: "Felicidade", archetypes: ["Inocente", "Bobo da Corte"] },
                { text: "Cuidado", archetypes: ["Cuidador", "Amante"] },
                { text: "Liberdade", archetypes: ["Explorador", "Rebelde"] }
            ]
        },
        {
            question: "7. Se fosse um slogan, seria algo como:",
            options: [
                { text: "Juntos, podemos conquistar tudo", archetypes: ["Herói", "Mago"] },
                { text: "Sorria, a vida é curta", archetypes: ["Bobo da Corte", "Inocente"] },
                { text: "Sempre ao seu lado", archetypes: ["Amante", "Cuidador"] },
                { text: "Pense diferente", archetypes: ["Rebelde", "Criador"] }
            ]
        },
        {
            question: "8. Qual característica combina mais com sua marca?",
            options: [
                { text: "Liderança e disciplina", archetypes: ["Governante", "Herói"] },
                { text: "Otimismo e leveza", archetypes: ["Inocente", "Bobo da Corte"] },
                { text: "Empatia e proximidade", archetypes: ["Amante", "Cuidador"] },
                { text: "Criatividade e ousadia", archetypes: ["Rebelde", "Criador"] }
            ]
        },
        {
            question: "9. Se fosse um produto, sua marca seria:",
            options: [
                { text: "Uma ferramenta poderosa", archetypes: ["Herói", "Mago"] },
                { text: "Um brinquedo ou jogo", archetypes: ["Bobo da Corte", "Inocente"] },
                { text: "Uma carta de amor", archetypes: ["Amante", "Cuidador"] },
                { text: "Um projeto inovador", archetypes: ["Rebelde", "Criador"] }
            ]
        },
        {
            question: "10. Seu público se conecta porque:",
            options: [
                { text: "Vê em você inspiração", archetypes: ["Herói", "Mago"] },
                { text: "Se diverte e relaxa", archetypes: ["Bobo da Corte", "Inocente"] },
                { text: "Se sente amado e acolhido", archetypes: ["Amante", "Cuidador"] },
                { text: "Quer quebrar padrões", archetypes: ["Rebelde", "Criador"] }
            ]
        },
        {
            question: "11. Se fosse uma celebridade, sua marca seria:",
            options: [
                { text: "Um herói ou líder", archetypes: ["Herói", "Governante"] },
                { text: "Um comediante", archetypes: ["Bobo da Corte", "Inocente"] },
                { text: "Um romântico ou cuidador", archetypes: ["Amante", "Cuidador"] },
                { text: "Um artista ousado", archetypes: ["Rebelde", "Criador"] }
            ]
        },
        {
            question: "12. Como você deseja ser lembrado?",
            options: [
                { text: "Como quem inspirou conquistas", archetypes: ["Herói", "Mago"] },
                { text: "Como quem espalhou alegria", archetypes: ["Bobo da Corte", "Inocente"] },
                { text: "Como quem cuidou e acolheu", archetypes: ["Amante", "Cuidador"] },
                { text: "Como quem inovou e transformou", archetypes: ["Rebelde", "Criador"] }
            ]
        }
    ];

    /**
     * Exibe a pergunta atual e suas opções.
     */
    function displayQuestion() {
        const question = quizData[currentQuestionIndex];
        questionText.textContent = question.question;
        optionsContainer.innerHTML = ''; // Limpa as opções anteriores

        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.classList.add('option-item');

            const radioInput = document.createElement('input');
            radioInput.type = 'radio';
            radioInput.name = 'question' + currentQuestionIndex; // Garante que apenas uma opção possa ser selecionada por pergunta
            radioInput.id = 'option' + currentQuestionIndex + '-' + index;
            radioInput.value = index; // Armazena o índice da opção

            const label = document.createElement('label');
            label.htmlFor = 'option' + currentQuestionIndex + '-' + index;
            label.textContent = option.text;

            optionDiv.appendChild(radioInput);
            optionDiv.appendChild(label);
            optionsContainer.appendChild(optionDiv);

            // Pré-seleciona a resposta do usuário se ela já tiver sido dada
            if (userAnswers[currentQuestionIndex] === index) {
                radioInput.checked = true;
            }
        });

        // Atualiza o estado dos botões de navegação
        prevBtn.style.display = currentQuestionIndex > 0 ? 'inline-block' : 'none';
        nextBtn.textContent = currentQuestionIndex === quizData.length - 1 ? 'Ver Resultado' : 'Próxima';
        updateNextButtonState();
    }

    /**
     * Salva a resposta selecionada para a pergunta atual.
     */
    function saveAnswer() {
        const selectedOption = document.querySelector(`input[name="question${currentQuestionIndex}"]:checked`);
        if (selectedOption) {
            userAnswers[currentQuestionIndex] = parseInt(selectedOption.value);
        } else {
            userAnswers[currentQuestionIndex] = undefined; // Nenhuma opção selecionada
        }
        updateNextButtonState();
    }

    /**
     * Habilita/desabilita o botão "Próxima"/'Ver Resultado' baseado na seleção.
     */
    function updateNextButtonState() {
        const selectedOption = document.querySelector(`input[name="question${currentQuestionIndex}"]:checked`);
        nextBtn.disabled = !selectedOption;
    }

    /**
     * Calcula as pontuações dos arquétipos com base nas respostas do usuário.
     */
    function calculateArchetypeScores() {
        // Resetar todas as pontuações para 0 antes de recalcular
        for (const archetype in archetypeScores) {
            archetypeScores[archetype] = 0;
        }

        userAnswers.forEach((answerIndex, questionIndex) => {
            if (answerIndex !== undefined) {
                const selectedOption = quizData[questionIndex].options[answerIndex];
                if (selectedOption && selectedOption.archetypes) {
                    selectedOption.archetypes.forEach(archetype => {
                        if (archetypeScores.hasOwnProperty(archetype)) { // Garante que o arquétipo existe
                            archetypeScores[archetype]++;
                        }
                    });
                }
            }
        });
    }

    /**
     * Exibe os resultados na tabela, incluindo o arquétipo predominante e secundário.
     */
    function displayResults() {
        calculateArchetypeScores(); // Calcula as pontuações antes de exibir

        quizSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');

        archetypeScoresBody.innerHTML = '';
        const sortedArchetypes = [];

        // Preenche a tabela de resultados e prepara para ordenar
        for (const archetype in archetypeScores) {
            const score = archetypeScores[archetype];
            sortedArchetypes.push({ name: archetype, score: score });

            const row = document.createElement('tr');
            const nameCell = document.createElement('td');
            const scoreCell = document.createElement('td');

            nameCell.textContent = archetype;
            scoreCell.textContent = score;

            row.appendChild(nameCell);
            row.appendChild(scoreCell);
            archetypeScoresBody.appendChild(row);
        }

        // Ordena os arquétipos: primeiro pela pontuação (descrescente),
        // depois por nome (alfabeticamente crescente) para desempate
        sortedArchetypes.sort((a, b) => {
            if (b.score !== a.score) {
                return b.score - a.score; // Pontuação decrescente
            }
            return a.name.localeCompare(b.name); // Alfabetico crescente para desempate
        });

        // --- Determina o Arquétipo Predominante ---
        if (sortedArchetypes.length === 0 || sortedArchetypes[0].score === 0) {
            predominantArchetypeDisplay.textContent = "Nenhum arquétipo predominante (todas as pontuações são 0).";
            predominantArchetypeDisplay.style.color = "#333";
            secondaryArchetypeDisplay.textContent = "Nenhum secundário claro.";
            secondaryArchetypeDisplay.style.color = "#6c757d";
        } else {
            let predominantName = sortedArchetypes[0].name;
            let predominantScore = sortedArchetypes[0].score;

            // Se o primeiro e o segundo têm a mesma pontuação, indica que houve um empate
            if (sortedArchetypes.length > 1 && sortedArchetypes[0].score === sortedArchetypes[1].score) {
                predominantName += " (Empate com o secundário)"; // Adiciona indicação de empate
            }
            
            predominantArchetypeDisplay.textContent = predominantName;
            predominantArchetypeDisplay.style.color = "#007bff";

            // --- Determina o Arquétipo Secundário ---
            if (sortedArchetypes.length > 1) {
                // O segundo elemento na lista ordenada (já com desempate) é o secundário
                secondaryArchetypeDisplay.textContent = sortedArchetypes[1].name;
                secondaryArchetypeDisplay.style.color = "#6c757d";
            } else { // Apenas um arquétipo com pontuação > 0
                secondaryArchetypeDisplay.textContent = "Nenhum secundário claro.";
                secondaryArchetypeDisplay.style.color = "#6c757d";
            }
        }
    }

    // --- Event Listeners ---

    // Navegação para a próxima pergunta ou ver resultados
    nextBtn.addEventListener('click', () => {
        saveAnswer(); // Salva a resposta da pergunta atual

        if (currentQuestionIndex < quizData.length - 1) {
            currentQuestionIndex++;
            displayQuestion();
        } else {
            displayResults();
        }
    });

    // Navegação para a pergunta anterior
    prevBtn.addEventListener('click', () => {
        saveAnswer(); // Salva a resposta da pergunta atual antes de voltar
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            displayQuestion();
        }
    });

    // Listener para o clique nas opções, para habilitar o botão Próxima
    optionsContainer.addEventListener('change', updateNextButtonState);

    // Reiniciar o quiz
    resetBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        userAnswers.length = 0; // Limpa as respostas
        // Resetar todas as pontuações para 0
        for (const archetype in archetypeScores) {
            archetypeScores[archetype] = 0;
        }
        resultsSection.classList.add('hidden');
        quizSection.classList.remove('hidden');
        displayQuestion();
    });

    // Inicia o quiz exibindo a primeira pergunta
    displayQuestion();
});
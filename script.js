const questions = [
    {
        question: "Что такое искусственный интеллект?",
        options: [
            "Направление информатики, создающее системы для выполнения интеллектуальных задач",
            "Технология создания компьютерных устройств",
            "Система хранения медицинских данных",
            "Программа, полностью имитирующая человеческое сознание"
        ],
        correct: 0,
        explanation: "ИИ — направление информатики, которое занимается созданием систем, способных выполнять задачи, обычно требующие человеческого интеллекта."
    },
    {
        question: "Что представляет собой машинное обучение?",
        options: [
            "Программирование каждого действия компьютера вручную",
            "Обучение компьютера на примерах для поиска закономерностей",
            "Создание исключительно многослойных нейронных сетей",
            "Обработка только текстовой информации"
        ],
        correct: 1,
        explanation: "При машинном обучении модель изучает примеры и самостоятельно находит закономерности в данных."
    },
    {
        question: "Какие технологии относятся к основным направлениям ИИ?",
        options: [
            "Нейронные сети",
            "Машинное обучение",
            "Глубокое обучение",
            "Компьютерная графика"
        ],
        correct: [0, 1, 2],
        multiple: true,
        explanation: "В материале перечислены нейронные сети, машинное обучение, глубокое обучение и обработка языка."
    },
    {
        question: "Что происходит на этапе проверки точности модели?",
        options: [
            "Собираются первоначальные данные",
            "Алгоритм настраивает параметры на примерах",
            "Модель проверяется на новых данных, не использованных непосредственно при обучении",
            "Система самостоятельно назначает лечение"
        ],
        correct: 2,
        explanation: "Проверка на новых данных позволяет оценить способность модели работать с ранее неизвестными случаями."
    },
    {
        question: "Как ИИ помогает при медицинской диагностике?",
        options: [
            "Самостоятельно назначает лечение",
            "Анализирует медицинские снимки и выделяет подозрительные участки",
            "Полностью заменяет обследования",
            "Гарантирует отсутствие диагностических ошибок"
        ],
        correct: 1,
        explanation: "ИИ анализирует рентгеновские снимки, КТ и МРТ, помогая врачам обнаруживать подозрительные участки."
    },
    {
        question: "Глубокое обучение использует многослойные нейронные сети.",
        options: ["Верно", "Неверно"],
        correct: 0,
        explanation: "Глубокое обучение — разновидность машинного обучения, основанная на многослойных нейронных сетях."
    },
    {
        question: "Некачественные или неполные данные не влияют на точность медицинской модели.",
        options: ["Верно", "Неверно"],
        correct: 1,
        explanation: "Некачественные данные могут приводить к ошибкам. Поэтому медицинские модели необходимо тщательно проверять."
    },
    {
        question: "Кто несёт ответственность за окончательное решение при использовании ИИ в медицине?",
        options: [
            "Искусственный интеллект",
            "Разработчик программного обеспечения",
            "Врач",
            "Медицинская информационная система"
        ],
        correct: 2,
        explanation: "ИИ является вспомогательным инструментом. Окончательное решение остаётся за врачом."
    }
];

let currentQuestion = 0;
let points = 0;
let answered = false;
let selectedAnswers = [];

function renderQuestion() {
    const q = questions[currentQuestion];
    answered = false;
    selectedAnswers = [];

    document.getElementById("questionCounter").textContent =
        `Вопрос ${currentQuestion + 1} из ${questions.length}`;

    document.getElementById("score").textContent =
        `Баллы: ${points}`;

    document.getElementById("quizProgress").style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    const content = document.getElementById("quizContent");

    content.innerHTML = `
        <h3 class="quiz-question">${q.question}</h3>

        ${q.multiple
            ? '<p style="color:var(--muted);font-size:13px;margin-bottom:15px;">Выбери все правильные варианты.</p>'
            : ''
        }

        <div class="quiz-options">
            ${q.options.map((option, index) => `
                <button class="quiz-option" data-index="${index}">
                    ${String.fromCharCode(65 + index)}. ${option}
                </button>
            `).join("")}
        </div>

        <div class="quiz-feedback" id="quizFeedback"></div>

        <button class="quiz-next" id="quizNext" disabled>
            ${currentQuestion === questions.length - 1
                ? "Завершить тест"
                : "Следующий вопрос"}
        </button>
    `;

    content.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", () => {
            selectAnswer(Number(button.dataset.index));
        });
    });

    document.getElementById("quizNext").addEventListener("click", nextQuestion);
}


function selectAnswer(index) {
    if (answered) return;

    const q = questions[currentQuestion];

    if (q.multiple) {
        const position = selectedAnswers.indexOf(index);

        if (position === -1) {
            selectedAnswers.push(index);
        } else {
            selectedAnswers.splice(position, 1);
        }

        document.querySelectorAll(".quiz-option").forEach((button, i) => {
            button.classList.toggle(
                "correct",
                selectedAnswers.includes(i)
            );
        });

        document.getElementById("quizNext").disabled =
            selectedAnswers.length === 0;

        return;
    }

    selectedAnswers = [index];
    checkAnswer();
}


function checkAnswer() {
    if (answered || selectedAnswers.length === 0) return;

    const q = questions[currentQuestion];
    answered = true;

    const correctAnswers = Array.isArray(q.correct)
        ? q.correct
        : [q.correct];

    const isCorrect =
        selectedAnswers.length === correctAnswers.length &&
        correctAnswers.every(answer => selectedAnswers.includes(answer));

    if (isCorrect) points++;

    document.querySelectorAll(".quiz-option").forEach((button, index) => {
        button.disabled = true;

        if (correctAnswers.includes(index)) {
            button.classList.add("correct");
        } else if (selectedAnswers.includes(index)) {
            button.classList.add("wrong");
        }
    });

    const feedback = document.getElementById("quizFeedback");

    feedback.innerHTML = `
        <strong>${isCorrect ? "Правильно!" : "Неправильно."}</strong>
        <p>${q.explanation}</p>
    `;

    feedback.classList.add("show");
    feedback.style.background = isCorrect
        ? "color-mix(in srgb, var(--green) 12%, transparent)"
        : "color-mix(in srgb, #e35d5d 10%, transparent)";

    document.getElementById("score").textContent =
        `Баллы: ${points}`;

    document.getElementById("quizNext").disabled = false;
}

function nextQuestion() {
    if (!answered) {
        if (questions[currentQuestion].multiple) {
            checkAnswer();
            return;
        }
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quizContent").style.display = "none";
    document.querySelector(".quiz-header").style.display = "none";

    const result = document.getElementById("quizResult");
    result.style.display = "block";

    document.getElementById("quizProgress").style.width = "100%";

    document.getElementById("resultScore").textContent =
        `${points} / ${questions.length}`;

    let message;

    if (points === 8) {
        message = "Отличный результат! Ты прекрасно усвоил материал.";
    } else if (points >= 6) {
        message = "Хороший результат! Большая часть материала усвоена.";
    } else if (points >= 4) {
        message = "Неплохо, но некоторые темы стоит повторить.";
    } else {
        message = "Рекомендуем ещё раз изучить материал и попробовать снова.";
    }

    document.getElementById("resultText").textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    points = 0;
    answered = false;

    document.getElementById("quizResult").style.display = "none";
    document.getElementById("quizContent").style.display = "block";
    document.querySelector(".quiz-header").style.display = "block";

    renderQuestion();
}

renderQuestion();
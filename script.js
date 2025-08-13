function shuffle(array) {
    let currentIndex = array.length, temporaryValue, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        temporaryValue = array[currentIndex];
        array[currentIndex] = array[randomIndex];
        array[randomIndex] = temporaryValue;
    }
    return array;
}

let shuffledQuestions = shuffle(questions);
let selectedQuestions = shuffledQuestions;
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;

function startTimer(duration) {
    let timer = duration;
    const timerElement = document.getElementById('timer');
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timer--;
        timerElement.textContent = timer;
        if (timer <= 0) {
            clearInterval(timerInterval);
            moveToNextQuestion();
        }
    }, 1000);
}

function loadQuestion() {
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    document.getElementById('question-text').textContent = currentQuestion.question;
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.dataset.index = index;
        btn.addEventListener('click', selectAnswer);
        optionsContainer.appendChild(btn);
    });
    startTimer(15);
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    document.getElementById('total-questions').textContent = selectedQuestions.length;
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const correctIndex = selectedQuestions[currentQuestionIndex].correct;
    if (parseInt(selectedBtn.dataset.index) === correctIndex) {
        score++;
    }
    const options = document.querySelectorAll('.option-btn');
    options.forEach(btn => {
        btn.disabled = true;
        if (parseInt(btn.dataset.index) === correctIndex) {
            btn.style.backgroundColor = '#2ecc71';
        } else {
            btn.style.backgroundColor = '#e74c3c';
        }
    });
    document.getElementById('next-btn').disabled = false;
}

function moveToNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < selectedQuestions.length) {
        loadQuestion();
        document.getElementById('next-btn').disabled = true;
    } else {
        document.getElementById('question-text').textContent = `Quiz Completed! Your Score: ${score}/50`;
        document.getElementById('options').innerHTML = '';
        document.getElementById('next-btn').style.display = 'none';
        clearInterval(timerInterval);
    }
}

document.getElementById('next-btn').addEventListener('click', moveToNextQuestion);

loadQuestion();
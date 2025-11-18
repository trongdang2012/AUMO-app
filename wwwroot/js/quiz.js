// Quiz Game - 10 EXTREME Difficult Questions (Đại học cũng éo trả lời được!)
const questions = [
    {
        question: 'Một bà lão có 5 con trai, mỗi con trai có 5 em gái. Gia đình có tổng cộng bao nhiêu người con (không tính bà)?',
        options: ['25 người', '30 người', '10 người', '5 người'],
        correct: 2  // 5 con trai + 5 em gái (dùng chung) = 10 người con
    },
    {
        question: 'Nếu bạn có một cái hộp, bạn có thể bỏ vào bao nhiêu cái hộp trống?',
        options: ['0', '1', 'Không xác định', 'Vô hạn'],
        correct: 2  // Tùy thuộc kích thước
    },
    {
        question: 'Một con xe chạy với vận tốc không đổi. Sau 1 giờ nó đi được 60km. Nếu nó chạy liên tục, sau bao lâu nó quay trở lại điểm xuất phát?',
        options: ['1 giờ', '2 giờ', 'Không bao giờ', '60 giờ'],
        correct: 2  // Không có thông tin về hướng đi
    },
    {
        question: 'Một người đứng ở góc nam-tây của một quảng trường hình vuông. Anh ta đi về phía bắc 10 bước, rồi quay trái 90 độ đi 10 bước, quay trái 90 độ lại đi 10 bước. Anh ta ở đâu?',
        options: ['Góc tây-bắc', 'Điểm xuất phát', 'Góc đông-nam', 'Giữa quảng trường'],
        correct: 0  // Đi theo hình vuông => góc tây-bắc
    },
    {
        question: 'Một kỳ thi có 100 người tham gia. 99% được đỗ. Muốn cho tỷ lệ đỗ xuống còn 98%, cần buộc bao nhiêu người thêm thi mà tất cả họ đều trượt?',
        options: ['1 người', '2 người', '50 người', '100 người'],
        correct: 3  // 99 người đỗ / (100+100) = 49.5% ≈ 50%
    },
    {
        question: 'Nếu tất cả những gì bạn nói đều là dối, thì câu này là thật hay dối?',
        options: ['Thật', 'Dối', 'Cả hai', 'Không xác định'],
        correct: 3  // Nghịch lý logic (Liar\'s paradox)
    },
    {
        question: 'Một miếng bánh pizza được cắt thành 4 phần bằng 2 nhát cắt thẳng. Câu sau đây đúng hay sai: Nếu cắt 3 nhát, luôn luôn được ít nhất 7 phần?',
        options: ['Đúng', 'Sai', 'Không thể xác định', 'Tùy cách cắt'],
        correct: 3  // 3 nhát cắt tối đa được 7 phần, nhưng tùy vào cách cắt
    },
    {
        question: 'Một viên gạch nặng 1kg. Một nửa viên gạch nặng bao nhiêu?',
        options: ['0.5kg', '0.25kg', 'Không thể xác định', 'Vô hạn'],
        correct: 2  // Một nửa viên gạch cũng nặng khoảng 0.5kg tùy vào mật độ
    },
    {
        question: 'Nếu a = b, a² = ab, a² - b² = ab - b², (a-b)(a+b) = b(a-b). Chia cả 2 vế cho (a-b) được: a+b = b, suy ra a = 0. Điều này đúng hay sai?',
        options: ['Đúng', 'Sai (vì a-b = 0, không thể chia)', 'Cả hai đều đúng', 'Lý thuyết không hiệu lực'],
        correct: 1  // Lỗi toán học cổ điển: chia cho 0
    },
    {
        question: 'Một bếp nước nóng có 2 vòi nước: vòi A chảy nước nóng, vòi B chảy nước lạnh. Nước từ cả 2 vòi mix lại sẽ là nhiệt độ bao nhiêu?',
        options: ['Trung bình cộng', 'Cao hơn trung bình', 'Thấp hơn trung bình', 'Tùy tỷ lệ mix'],
        correct: 3  // Phụ thuộc vào lưu lượng từng vòi
    }
];

let currentQuestion = 0;
let quizScore = 0;
let userAnswers = [];

document.addEventListener('DOMContentLoaded', function() {
    loadQuestion();
});

function loadQuestion() {
    const container = document.getElementById('quizContainer');
    const question = questions[currentQuestion];
    
    container.innerHTML = `
        <div class="question-card">
            <h2>${question.question}</h2>
            <div class="options-grid">
                ${question.options.map((option, index) => `
                    <button class="option-btn" onclick="selectAnswer(${index})">
                        ${option}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
    
    updateProgress();
    updateButtons();
}

function selectAnswer(index) {
    userAnswers[currentQuestion] = index;
    
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, i) => {
        btn.classList.remove('selected', 'correct', 'incorrect');
        
        if (i === index) {
            if (i === questions[currentQuestion].correct) {
                btn.classList.add('selected', 'correct');
                quizScore++;
                playSuccessSound();
            } else {
                btn.classList.add('selected', 'incorrect');
                playErrorSound();
            }
        }
    });
    
    setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
            nextQuestion();
        } else {
            setTimeout(() => {
                submitQuiz();
            }, 800);
        }
    }, 1500);
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function updateProgress() {
    const percentage = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('questionCount').textContent = `Câu ${currentQuestion + 1} / ${questions.length}`;
}

function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.style.display = currentQuestion > 0 ? 'inline-block' : 'none';
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function submitQuiz() {
    completeQuiz();
}

function completeQuiz() {
    location.href = '/Game/LevelComplete?gameType=Quiz&score=' + quizScore + '&maxScore=' + questions.length;
}

function playSuccessSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = 900;
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.15);
}

function playErrorSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = 400;
    gain.gain.setValueAtTime(0.2, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.15);
}

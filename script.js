// ==========================================
// 1. بنك البيانات (الكلمات والموضوعات)
// ==========================================
const charadesWords = [
    "طباخ يحرق الأكل",
    "شخص يتسلق جبل مرتفع",
    "لاعب كرة قدم يضيع ركلة جزاء",
    "طيار في عاصفة هوائية",
    "شخص يحاول نوم وسط إزعاج",
    "ملاكم يخسر المباراة",
    "شخص يأكل فلفل حار جداً"
];

const topicsList = [
    { topic: "مطعم بيتزا", secret: "بيتزا ببروني" },
    { topic: "وسائل المواصلات", secret: "طائرة هليكوبتر" },
    { topic: "المهن", secret: "طبيب أسنان" },
    { topic: "حيوانات", secret: "زرافة" }
];

// ==========================================
// 2. إدارة النقاط وحفظها في LocalStorage
// ==========================================
let scores = {
    team1: parseInt(localStorage.getItem('team1_score')) || 0,
    team2: parseInt(localStorage.getItem('team2_score')) || 0
};

function updateScoreUI() {
    document.getElementById('score-team1').innerText = scores.team1;
    document.getElementById('score-team2').innerText = scores.team2;
}

function changeScore(team, delta) {
    scores[team] = Math.max(0, scores[team] + delta);
    localStorage.setItem(`${team}_score`, scores[team]);
    updateScoreUI();
}

function resetScores() {
    scores.team1 = 0;
    scores.team2 = 0;
    localStorage.setItem('team1_score', 0);
    localStorage.setItem('team2_score', 0);
    updateScoreUI();
}

// ==========================================
// 3. منطق لعبة "بدون كلام" والمؤقت
// ==========================================
let timerInterval = null;

function nextCharadesWord() {
    const randomIndex = Math.floor(Math.random() * charadesWords.length);
    document.getElementById('charades-word').innerText = charadesWords[randomIndex];
}

function startTimer(seconds) {
    clearInterval(timerInterval);
    let timeLeft = seconds;
    const timerDisplay = document.getElementById('charades-timer');

    timerInterval = setInterval(() => {
        let minutes = Math.floor(timeLeft / 60);
        let secs = timeLeft % 60;
        
        minutes = minutes < 10 ? '0' + minutes : minutes;
        secs = secs < 10 ? '0' + secs : secs;

        timerDisplay.innerText = `${minutes}:${secs}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerDisplay.innerText = "⏰ انتهى الوقت!";
        }
        timeLeft--;
    }, 1000);
}

// ==========================================
// 4. منطق لعبة "خارج الموضوع"
// ==========================================
let imposterState = {
    playersCount: 4,
    imposterIndex: 0,
    currentTurn: 0,
    currentTopic: null,
    isRevealed: false
};

function setupImposterGame() {
    const countInput = parseInt(document.getElementById('player-count').value);
    imposterState.playersCount = countInput;
    imposterState.imposterIndex = Math.floor(Math.random() * countInput);
    imposterState.currentTurn = 0;
    
    // اختيار موضوع عشوائي
    const randomTopicIndex = Math.floor(Math.random() * topicsList.length);
    imposterState.currentTopic = topicsList[randomTopicIndex];

    document.getElementById('imposter-setup').style.display = 'none';
    document.getElementById('imposter-game').style.display = 'block';
    
    updateTurnUI();
}

function updateTurnUI() {
    if (imposterState.currentTurn < imposterState.playersCount) {
        document.getElementById('player-turn').innerText = `دور اللاعب رقم ${imposterState.currentTurn + 1}: (اضغط كشف)`;
        document.getElementById('secret-word-display').innerText = "***";
        document.getElementById('reveal-btn').innerText = "كشف الدور";
        imposterState.isRevealed = false;
    } else {
        document.getElementById('player-turn').innerText = "تم توزيع الأدوار على جميع اللاعبين! ابدأوا النقاش الآن 🗣️";
        document.getElementById('secret-word-display').innerText = `الموضوع الأصلي: ${imposterState.currentTopic.topic}`;
        document.getElementById('reveal-btn').style.display = 'none';
    }
}

function revealRole() {
    const display = document.getElementById('secret-word-display');
    const btn = document.getElementById('reveal-btn');

    if (!imposterState.isRevealed) {
        if (imposterState.currentTurn === imposterState.imposterIndex) {
            display.innerText = "🚨 أنت خارج الموضوع!";
        } else {
            display.innerText = `السر: ${imposterState.currentTopic.secret}`;
        }
        btn.innerText = "إخفاء والانتقال للتالي";
        imposterState.isRevealed = true;
    } else {
        imposterState.currentTurn++;
        updateTurnUI();
    }
}

function resetImposterGame() {
    document.getElementById('imposter-setup').style.display = 'block';
    document.getElementById('imposter-game').style.display = 'none';
    document.getElementById('reveal-btn').style.display = 'inline-block';
}

// تشغيل جلب النقاط من الـ LocalStorage عند تحميل الصفحة أول مرة
updateScoreUI();

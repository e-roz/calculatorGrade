const quizContainer = document.getElementById('quiz-activities-container');
const addQuizBtn = document.getElementById('add-quiz-btn');
const removeQuizBtn = document.getElementById('remove-quiz-btn');
const performanceContainer = document.getElementById('performance-container');
const addPerformanceBtn = document.getElementById('add-performance-btn');
const removePerformanceBtn = document.getElementById('remove-performance-btn');
const calculateGradeBtn = document.getElementById('calculate-grade-btn');
const examScoreInput = document.getElementById('exam-score');
const gradeResultArea = document.getElementById('grade-result-area');
const messageBox = document.getElementById('message-box');

// Helper to show messages
function showMessage(message) {
    messageBox.textContent = message;
    messageBox.classList.remove('hidden');
    gradeResultArea.textContent = '';
}
function hideMessage() {
    messageBox.classList.add('hidden');
}

// Dynamic row creation for quizzes and performance tasks
function createQuizRow() {
    const newRow = document.createElement('div');
    newRow.className = 'quiz-row';
    newRow.innerHTML = `
        <input type="number" class="quiz-score" min="0" placeholder="">
        <span style="color:#e6a5c7;">/</span>
        <input type="number" class="quiz-total" min="1" placeholder="">
    `;
    return newRow;
}
function createPerformanceRow() {
    const newRow = document.createElement('div');
    newRow.className = 'activity-row';
    newRow.innerHTML = `
        <input type="number" class="performance-score" min="0" placeholder="">
        <span style="color:#e6a5c7;">/</span>
        <input type="number" class="performance-total" min="1" placeholder="">
    `;
    return newRow;
}

// Add initial rows
quizContainer.appendChild(createQuizRow());
performanceContainer.appendChild(createPerformanceRow());

addQuizBtn.onclick = () => quizContainer.appendChild(createQuizRow());
removeQuizBtn.onclick = () => {
    if (quizContainer.children.length > 1) quizContainer.lastElementChild.remove();
};
addPerformanceBtn.onclick = () => performanceContainer.appendChild(createPerformanceRow());
removePerformanceBtn.onclick = () => {
    if (performanceContainer.children.length > 1) performanceContainer.lastElementChild.remove();
};

calculateGradeBtn.onclick = () => {
    hideMessage();
    let quizScoredSum = 0, quizTotalSum = 0;
    let performanceScoredSum = 0, performanceTotalSum = 0;

    // Get all quiz/activity inputs
    const quizScores = quizContainer.querySelectorAll('.quiz-score');
    const quizTotals = quizContainer.querySelectorAll('.quiz-total');
    const performanceScores = performanceContainer.querySelectorAll('.performance-score');
    const performanceTotals = performanceContainer.querySelectorAll('.performance-total');
    const examScore = parseFloat(examScoreInput.value);

    // Validate exam
    if (isNaN(examScore) || examScore < 0 || examScore > 70) {
        showMessage("Please enter a valid score for the examination (0-70).");
        return;
    }

    // Calculate quizzes and activities score
    for (let i = 0; i < quizScores.length; i++) {
        const score = parseFloat(quizScores[i].value);
        const total = parseFloat(quizTotals[i].value);
        if (isNaN(score) || isNaN(total) || score < 0 || total <= 0) {
            showMessage("Please enter valid, non-zero total points for all quizzes.");
            return;
        }
        if (score > total) {
            showMessage("Points scored cannot be greater than total points for quizzes.");
            return;
        }
        quizScoredSum += score;
        quizTotalSum += total;
    }
    const quizFinalPercentage = quizTotalSum > 0 ? (quizScoredSum / quizTotalSum) * 100 : 0;

    // Calculate activities/performance task score
    for (let i = 0; i < performanceScores.length; i++) {
        const score = parseFloat(performanceScores[i].value);
        const total = parseFloat(performanceTotals[i].value);
        if (isNaN(score) || isNaN(total) || score < 0 || total <= 0) {
            showMessage("Please enter valid, non-zero total points for all performance tasks.");
            return;
        }
        if (score > total) {
            showMessage("Points scored cannot be greater than total points for performance tasks.");
            return;
        }
        performanceScoredSum += score;
        performanceTotalSum += total;
    }
    const performanceFinalPercentage = performanceTotalSum > 0 ? (performanceScoredSum / performanceTotalSum) * 100 : 0;

    // Calculate examination percentage
    const examFinalPercentage = (examScore / 70) * 100;

    // Final grade calculation using the specified weights
    const finalGrade = (quizFinalPercentage * 0.20) + (performanceFinalPercentage * 0.30) + (examFinalPercentage * 0.50);

    gradeResultArea.textContent = `Your Final Grade: ${finalGrade.toFixed(2)}%`;
};
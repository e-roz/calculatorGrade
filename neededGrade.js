// Needed Grade Calculator Logic

const weights = {
    prelim: 0.2,
    midterm: 0.2,
    prefinals: 0.2,
    finals: 0.4
};

const targetGradeInput = document.getElementById('targetGradeInput');
const prelimInput = document.getElementById('prelimInput');
const midtermInput = document.getElementById('midtermInput');
const prefinalsInput = document.getElementById('prefinalsInput');
const finalsInput = document.getElementById('finalsInput');
const resultNeeded = document.getElementById('resultNeeded');
const cuteGif = document.getElementById('cuteGif');

// Set your gif filenames here
const happyGif = "happy.gif";
const sadGif = "sad.gif";

[targetGradeInput, prelimInput, midtermInput, prefinalsInput, finalsInput].forEach(input => {
    input.addEventListener('input', calculateNeededGrades);
});

function calculateNeededGrades() {
    const target = parseFloat(targetGradeInput.value);
    const prelim = parseFloat(prelimInput.value);
    const midterm = parseFloat(midtermInput.value);
    const prefinals = parseFloat(prefinalsInput.value);
    const finals = parseFloat(finalsInput.value);

    if (isNaN(target) || target < 0 || target > 100) {
        resultNeeded.textContent = "Please enter your target grade (0-100).";
        resultNeeded.style.color = "#e573b7";
        cuteGif.src = happyGif;
        return;
    }

    let entered = [];
    let remaining = [];
    if (!isNaN(prelim)) entered.push({grade: prelim, weight: weights.prelim});
    else remaining.push({term: "Prelim", weight: weights.prelim});
    if (!isNaN(midterm)) entered.push({grade: midterm, weight: weights.midterm});
    else remaining.push({term: "Midterm", weight: weights.midterm});
    if (!isNaN(prefinals)) entered.push({grade: prefinals, weight: weights.prefinals});
    else remaining.push({term: "Prefinals", weight: weights.prefinals});
    if (!isNaN(finals)) entered.push({grade: finals, weight: weights.finals});
    else remaining.push({term: "Finals", weight: weights.finals});

    let currentTotal = entered.reduce((sum, item) => sum + item.grade * item.weight, 0);
    let remainingWeight = remaining.reduce((sum, item) => sum + item.weight, 0);

    if (remainingWeight === 0) {
        if (Math.abs(currentTotal - target) < 0.01 || currentTotal > target) {
            resultNeeded.textContent = `🎉 You have achieved your target grade! (${currentTotal.toFixed(2)}%)`;
            resultNeeded.style.color = "#b39ddb";
            cuteGif.src = happyGif;
        } else {
            resultNeeded.textContent = `😢 Not possible for your current grades. (${currentTotal.toFixed(2)}%)`;
            resultNeeded.style.color = "#e573b7";
            cuteGif.src = sadGif;
        }
        return;
    }

    let neededSum = target - currentTotal;
    let neededPerTerm = neededSum / remainingWeight;

    if (neededPerTerm > 100 || neededPerTerm < 0) {
        resultNeeded.textContent = "😢 Not possible for your current grade in past terms.";
        resultNeeded.style.color = "#e573b7";
        cuteGif.src = sadGif;
        return;
    }

    let msg = "You need at least:<br>";
    remaining.forEach(item => {
        let needed = neededPerTerm;
        if (needed > 100) needed = 100;
        if (needed < 0) needed = 0;
        msg += `<b>${item.term}:</b> <span style="color:#e573b7">${needed.toFixed(2)}%</span> <span style="color:#b39ddb;font-size:0.95em;">(${Math.round(item.weight*100)}%)</span><br>`;
    });
    resultNeeded.innerHTML = msg;
    resultNeeded.style.color = "#e573b7";
    cuteGif.src = happyGif;
}
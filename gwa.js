const gradeOptions = [
    "1.0", "1.25", "1.5", "1.75", "2.0", "2.25", "2.5", "2.75", "3.0", "5.0"
];

const gwaInputs = document.getElementById('gwaInputs');
const addRowBtn = document.getElementById('addRowBtn');
const gwaResult = document.getElementById('gwaResult');

function createRow() {
    const row = document.createElement('div');
    row.className = 'gwa-row';

    // Grade select
    const gradeSelect = document.createElement('select');
    gradeOptions.forEach(val => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = val;
        gradeSelect.appendChild(opt);
    });

    // Units input
    const unitsInput = document.createElement('input');
    unitsInput.type = 'number';
    unitsInput.min = '0';
    unitsInput.placeholder = 'Units';

    // Remove button
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.textContent = '✕';
    removeBtn.title = 'Remove';

    removeBtn.onclick = () => {
        gwaInputs.removeChild(row);
        calculateGWA();
    };

    gradeSelect.onchange = calculateGWA;
    unitsInput.oninput = calculateGWA;

    row.appendChild(gradeSelect);
    row.appendChild(unitsInput);
    row.appendChild(removeBtn);

    gwaInputs.appendChild(row);
}

function calculateGWA() {
    let totalUnits = 0;
    let totalWeighted = 0;
    let valid = false;

    Array.from(gwaInputs.children).forEach(row => {
        const grade = parseFloat(row.children[0].value);
        const units = parseFloat(row.children[1].value);
        if (!isNaN(grade) && !isNaN(units) && units > 0) {
            totalUnits += units;
            totalWeighted += grade * units;
            valid = true;
        }
    });

    if (!valid || totalUnits === 0) {
        gwaResult.textContent = "Please enter at least one valid grade and units.";
        gwaResult.style.color = "#e573b7";
        return;
    }

    const gwa = totalWeighted / totalUnits;
    gwaResult.innerHTML = `Your <b>GWA</b> is <span style="color:#e573b7">${gwa.toFixed(4)}</span>`;
    gwaResult.style.color = "#e573b7";
}

// Add initial row
createRow();

addRowBtn.onclick = () => {
    createRow();
};

gwaInputs.addEventListener('input', calculateGWA);
gwaInputs.addEventListener('change', calculateGWA);
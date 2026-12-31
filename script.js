const inputAtag = document.querySelector("#a");
const inputBtag = document.querySelector("#b");
const inputCtag = document.querySelector("#c");
const inputDtag = document.querySelector("#d");
const inputEtag = document.querySelector("#e");
const inputFtag = document.querySelector("#f");
const xTag = document.querySelector(".xtag");
const yTag = document.querySelector(".ytag");
const solutionPanel = document.querySelector(".solution-panel");
const formTag = document.querySelector("form");
const inputFields = [inputAtag, inputBtag, inputCtag, inputDtag, inputEtag, inputFtag];

const formatNumber = (value) => {
    if (Object.is(value, -0)) {
        return "0";
    }
    return String(Number(value.toPrecision(12)));
};

const clearSolution = () => {
    xTag.textContent = "";
    yTag.textContent = "";
    solutionPanel.style.display = "";
};

const showError = (message) => {
    clearSolution();
    alert(message);
};

formTag.addEventListener("submit", (event) => {
    event.preventDefault();
    clearSolution();

    const rawValues = inputFields.map((input) => input.value.trim());
    if (rawValues.some((value) => value.length === 0)) {
        showError("Please fill in all six values.");
        return;
    }

    const values = rawValues.map(Number);
    if (values.some((value) => !Number.isFinite(value))) {
        showError("Please enter numbers only.");
        return;
    }

    const [a, b, c, d, e, f] = values;
    const determinant = a * e - b * d;
    const scale = Math.max(Math.abs(a * e), Math.abs(b * d));

    if (Math.abs(determinant) <= 1e-12 * Math.max(scale, 1)) {
        showError("This system has no unique solution. The equations are parallel or the same line.");
        return;
    }

    const x = (c * e - b * f) / determinant;
    const y = (a * f - c * d) / determinant;

    xTag.textContent = `x is ${formatNumber(x)}`;
    yTag.textContent = `y is ${formatNumber(y)}`;
    solutionPanel.style.display = "block";
});

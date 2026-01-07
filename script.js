const canvas = document.getElementById("mindCanvas");
const ctx = canvas.getContext("2d");

let load = 0;
let startTime = 0;
let a, b;

function newQuestion() {
    a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * 10) + 1;
    document.getElementById("question").textContent = `${a} + ${b} = ?`;
    document.getElementById("answer").value = "";
    startTime = performance.now();
}

function submit() {
    const ans = parseInt(document.getElementById("answer").value);
    const timeTaken = (performance.now() - startTime) / 1000;

    if (ans !== a + b) load += 10;
    load += Math.max(0, timeTaken - 2) * 5;

    load = Math.min(load, 100);
    drawMind();

    document.getElementById("feedback").textContent =
        `Cognitive Load: ${Math.round(load)}%`;

    newQuestion();
}

function drawMind() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const center = canvas.width / 2;
    const baseRadius = 120;
    const distortion = load;

    ctx.beginPath();
    for (let i = 0; i < 360; i++) {
        const angle = i * Math.PI / 180;
        const radius = baseRadius + Math.sin(angle * 6) * distortion;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();

    ctx.strokeStyle = `hsl(${120 - load}, 100%, 50%)`;
    ctx.lineWidth = 3;
    ctx.stroke();
}

newQuestion();

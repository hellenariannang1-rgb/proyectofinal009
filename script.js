let votos = [0, 0, 0];
const nombres = ["Rosa Roja", "Rosa Blanca", "Rosa Rosada"];

function addVote(index) {
    votos[index]++;
    actualizarBotones();
    mostrarResultado();
}

function actualizarBotones() {
    const botones = document.querySelectorAll(".like-btn");
    botones.forEach((btn, i) => {
        btn.textContent = `❤️ ${votos[i]} votos`;
    });
}

function mostrarResultado() {
    const total = votos.reduce((a, b) => a + b, 0);
    if (total === 0) {
        document.getElementById("resultado").textContent = "Aún no hay votos.";
        return;
    }

    const max = Math.max(...votos);
    const ganadores = nombres.filter((_, i) => votos[i] === max);
    document.getElementById("resultado").textContent =
        `🌸 Rosa más votada: ${ganadores.join(" y ")} (${max} votos)`;
}

function resetVotes() {
    votos = [0, 0, 0];
    actualizarBotones();
    document.getElementById("resultado").textContent = "Aún no hay votos.";
}

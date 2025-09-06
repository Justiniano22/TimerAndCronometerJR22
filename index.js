function formatoTiempo(segundos) {
    let horas = Math.floor(segundos / 3600);
    let mins = Math.floor((segundos % 3600) / 60);
    let secs = segundos % 60;

    return (
        String(horas).padStart(2, "0") + ":" +
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0")
    );
}

// ================== TIMER ==================
let tiempo = 10; 
let intervaloTimer;
let pausado = false;

function iniciarTimer() {
  detenerTimer(); // evitar duplicados

let horas = parseInt(document.getElementById("horasInput").value) || 0;
let minutos = parseInt(document.getElementById("minutosInput").value) || 0;
let segundos = parseInt(document.getElementById("segundosInput").value) || 0;

  tiempo = horas * 3600 + minutos * 60 + segundos;

document.getElementById("timer").textContent = formatoTiempo(tiempo);

intervaloTimer = setInterval(() => {
        if (!pausado) {
        tiempo--;
        document.getElementById("timer").textContent = formatoTiempo(tiempo);

        if (tiempo <= 0) {
            clearInterval(intervaloTimer);
            alert("¡Tiempo finalizado!");
        }
        }
    }, 1000);
}

function pausarTimer() {
    pausado = true;
}

function reanudarTimer() {
    pausado = false;
}

function detenerTimer() {
    clearInterval(intervaloTimer);
    pausado = false;
}

// ================== CRONÓMETRO ==================
let tiempoCrono = 0;
let intervaloCrono;

function iniciarCronometro() {
    if (!intervaloCrono) {
        intervaloCrono = setInterval(() => {
        tiempoCrono++;
        document.getElementById("cronometro").textContent = formatoTiempo(tiempoCrono);
        }, 1000);
    }
}

function pausarCronometro() {
    clearInterval(intervaloCrono);
    intervaloCrono = null;
}

function resetearCronometro() {
    pausarCronometro();
    tiempoCrono = 0;
    document.getElementById("cronometro").textContent = formatoTiempo(tiempoCrono);
}

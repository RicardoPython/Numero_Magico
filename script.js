
// ============================================
// JUEGO DEL NÚMERO MÁGICO
// ============================================

// Elementos del DOM
const guessInput = document.getElementById('guessInput');
const guessButton = document.getElementById('guessButton');
const messageDiv = document.getElementById('message');
const attemptsDisplay = document.getElementById('attemptsDisplay');
const previousGuessesList = document.getElementById('previousGuesses');
const restartButton = document.getElementById('restartButton');

// Variables del juego
let numeroMagico;          // Número aleatorio a adivinar
let intentosRestantes = 10; // Intentos máximos
let historial = [];         // Array con los números intentados

// ============================================
// FUNCIÓN: Iniciar un nuevo juego (o reiniciar)
// ============================================
function iniciarJuego() {
    // Generar número aleatorio entre 1 y 100
    numeroMagico = Math.floor(Math.random() * 100) + 1;

    // Reiniciar contadores y UI
    intentosRestantes = 10;
    historial = [];
    actualizarIntentosDisplay();
    limpiarHistorial();

    // Habilitar campo y botón
    guessInput.disabled = false;
    guessButton.disabled = false;
    guessInput.value = '';
    guessInput.focus();

    // Ocultar botón de reinicio
    restartButton.classList.add('hidden');

    // Mostrar mensaje de bienvenida
    mostrarMensaje('¡Escribe un número y comienza!', 'info');
}

// ============================================
// FUNCIÓN: Actualizar el texto de intentos restantes
// ============================================
function actualizarIntentosDisplay() {
    attemptsDisplay.textContent = `Intentos restantes: ${intentosRestantes}`;
}

// ============================================
// FUNCIÓN: Limpiar la lista de intentos anteriores
// ============================================
function limpiarHistorial() {
    previousGuessesList.innerHTML = '';
}

// ============================================
// FUNCIÓN: Agregar un intento a la lista visual
// ============================================
function agregarIntentoAlHistorial(numero) {
    const li = document.createElement('li');
    li.textContent = numero;
    previousGuessesList.appendChild(li);
}

// ============================================
// FUNCIÓN: Mostrar mensaje con estilo (success, error, info)
// ============================================
function mostrarMensaje(texto, tipo) {
    messageDiv.textContent = texto;
    // Remover clases anteriores
    messageDiv.className = 'message';
    // Agregar clase según el tipo
    if (tipo === 'success') {
        messageDiv.classList.add('success');
    } else if (tipo === 'error') {
        messageDiv.classList.add('error');
    } else if (tipo === 'info') {
        messageDiv.classList.add('info');
    }
}

// ============================================
// FUNCIÓN: Terminar el juego (deshabilitar entradas y mostrar reinicio)
// ============================================
function terminarJuego() {
    guessInput.disabled = true;
    guessButton.disabled = true;
    restartButton.classList.remove('hidden');
}

// ============================================
// FUNCIÓN: Manejar el intento del jugador
// ============================================
function manejarAdivinanza() {
    // Obtener el número ingresado y validar
    const numero = parseInt(guessInput.value, 10);

    // Validar que sea un número válido entre 1 y 100
    if (isNaN(numero) || numero < 1 || numero > 100) {
        mostrarMensaje(' Por favor, ingresa un número entre 1 y 100.', 'error');
        guessInput.value = '';
        guessInput.focus();
        return;
    }

    // Verificar si el número ya fue intentado (opcional, pero mejora UX)
    if (historial.includes(numero)) {
        mostrarMensaje(' Ya intentaste ese número. Prueba con otro.', 'info');
        guessInput.value = '';
        guessInput.focus();
        return;
    }

    // Registrar el intento
    historial.push(numero);
    agregarIntentoAlHistorial(numero);
    intentosRestantes--;
    actualizarIntentosDisplay();

    // Comparar con el número mágico
    if (numero === numeroMagico) {
        // ACIERTO
        mostrarMensaje(` ¡Felicidades! Adivinaste el número mágico (${numeroMagico}).`, 'success');
        terminarJuego();
    } else {
        // FALLO
        if (intentosRestantes === 0) {
            // Sin intentos restantes
            mostrarMensaje(` ¡Agotaste tus intentos! El número mágico era ${numeroMagico}.`, 'error');
            terminarJuego();
        } else {
            // Aún quedan intentos: dar pista
            const pista = numero < numeroMagico ? 'mayor' : 'menor';
            mostrarMensaje(`🔍 El número mágico es **${pista}** que ${numero}. Te quedan ${intentosRestantes} intentos.`, 'info');
            guessInput.value = '';
            guessInput.focus();
        }
    }
}

// ============================================
// EVENTOS
// ============================================

// Evento al hacer clic en "Adivinar"
guessButton.addEventListener('click', manejarAdivinanza);

// Evento al presionar "Enter" en el campo de entrada
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        manejarAdivinanza();
    }
});

// Evento para reiniciar el juego
restartButton.addEventListener('click', iniciarJuego);

// Iniciar el juego automáticamente al cargar la página
window.addEventListener('load', iniciarJuego);
const utils = require('./utils'); // <--- Ahora usamos el módulo de utilidades

// Definimos las palabras prohibidas fuera para mayor claridad
const STOP_WORDS = ['el', 'la', 'de', 'que', 'y', 'en', 'un', 'a', 'los', 'las', 'del', 'se', 'no', 'por', 'con'];

function analizarTexto(texto) {
    const textoLimpio = utils.limpiarTexto(texto); // <--- Reutilización (Adiós duplicidad)
    const palabras = textoLimpio.split(/\s+/).filter(p => p.length > 0);
    const totalPalabras = palabras.length;

    const frecuencia = {};
    palabras.forEach(p => {
        if (!STOP_WORDS.includes(p)) {
            frecuencia[p] = (frecuencia[p] || 0) + 1;
        }
    });

    const ranking = Object.entries(frecuencia)
        .sort((a, b) => b[1] - a[1]);

    return { totalPalabras, ranking };
}

function buscarPalabraEspecial(texto, palabra) {
    // Reutilizamos la limpieza también aquí
    const palabras = utils.limpiarTexto(texto).split(/\s+/);
    return palabras.filter(p => p === palabra.toLowerCase()).length;
}

function calcularLongitudMedia(texto) {
    // Reutilizamos la limpieza también aquí
    const palabras = utils.limpiarTexto(texto).split(/\s+/).filter(p => p.length > 0);
    const suma = palabras.reduce((acc, p) => acc + p.length, 0);
    return palabras.length > 0 ? (suma / palabras.length).toFixed(2) : 0;
}

module.exports = { analizarTexto, buscarPalabraEspecial, calcularLongitudMedia };
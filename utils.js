function limpiarTexto(texto) {
    return texto.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
}

function imprimirTitulo(titulo) {
    console.log(`\n--- ${titulo.toUpperCase()} ---`);
}

module.exports = { limpiarTexto, imprimirTitulo };
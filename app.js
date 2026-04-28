const reader = require('./reader');
const analyzer = require('./analyzer');
const utils = require('./utils');

const rutaArchivo = './el_quijote.txt';

reader.leerQuijote(rutaArchivo, (contenido) => {
    if (!contenido) return;

    // LÓGICA NIVEL LEGENDARIO
    const args = process.argv.slice(2);
    let palabraABuscar = "quijote";
    let topN = 10;

    args.forEach(arg => {
        if (arg.startsWith('--buscar=')) palabraABuscar = arg.split('=')[1];
        if (arg.startsWith('--top=')) topN = parseInt(arg.split('=')[1]);
    });

    // PROCESAMIENTO
    const resultados = analyzer.analizarTexto(contenido);
    const vecesPalabra = analyzer.buscarPalabraEspecial(contenido, palabraABuscar);
    const media = analyzer.calcularLongitudMedia(contenido);

    // Filtramos el ranking según el TOP solicitado por el usuario
    const rankingPersonalizado = resultados.ranking.slice(0, topN);

    // CONSTRUCCIÓN DEL INFORME
    const fecha = new Date().toLocaleString();
    const informeTXT = `
================================================
    INFORME LEGENDARIO - EL QUIJOTE PROCESSED
================================================
Fecha de generación: ${fecha}
------------------------------------------------
ESTADÍSTICAS GENERALES:
- Caracteres: ${contenido.length}
- Palabras totales: ${resultados.totalPalabras}
- Longitud media: ${media} letras

BÚSQUEDA PERSONALIZADA:
- La palabra "${palabraABuscar}" aparece: ${vecesPalabra} veces

RANKING DE PALABRAS (TOP ${topN}):
${rankingPersonalizado.map((p, i) => `${i + 1}. ${p[0]}: ${p[1]}`).join('\n')}
================================================
    `;

    reader.guardarResultados('./resultados.txt', informeTXT);
    utils.imprimirTitulo("Misión Legendaria Completada");
});
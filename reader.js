const fs = require(`fs`);

function leerQuijote(ruta, callback) {

    if (!fs.existsSync(ruta)) {
        console.error(`Cuidado! El archivo "${ruta}" no ha sido hallado en estos reinos.`);
        return;
    }

    fs.readFile(ruta, `utf-8`, (err, data) => {
        if (err) {
            console.error(`Error de los molinos`, err);
            return;
        }
        callback(data);
    });
}

function guardarResultados(ruta, datos) {
    const contenido = typeof datos === `object` ? JSON.stringify(datos, null, 2) : datos;

    fs.writeFile(ruta, contenido, (err) => {
        if (err) {
            console.error(`Error al escribir el pergamino de resultados!`, err);
            return;
        }
        console.log(`Resultados guardados con exito en: ${ruta}`);
    });
}

module.exports = { leerQuijote, guardarResultados };
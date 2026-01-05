const fs = require('node:fs/promises');
const fs2 = require('fs')


const dbPath = "./db/lugares.json";

const guardarHistorial = ( historial ) => {
    let payload = {
        historial
    }
    
    fs.writeFile(dbPath, JSON.stringify(payload, null, 2));
}

const leerDB = async() => {
    if (fs2.existsSync(dbPath)) {
        const info = await fs.readFile(dbPath, {encoding: "utf-8"});
        const data = JSON.parse(info, null);

        return data.historial;
    }
}



module.exports = {
    guardarHistorial,
    leerDB,
}
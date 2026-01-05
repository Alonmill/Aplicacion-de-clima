require('dotenv').config()

const { leerDB } = require('./helpers/guardar_leer_DB');
const { inquirerMenu, pausa, listarLugares } = require('./helpers/inquirer');
const {leerInput} = require('./helpers/inquirer');
const Busqueda = require('./models/busquedas');

const main = async() => {
    let busquedas = new Busqueda();
    let opcion;

    do {
         opcion = await inquirerMenu();
        switch(opcion) {
            case 1:
                // Mostrar mensaje
                const buscar = await leerInput("Ciudad: ");
                
                //Buscar los lugares
                let arraylugares = await busquedas.ciudad( buscar );

                // Seleccionar el lugar
                const idLugar = await listarLugares(arraylugares);
               
                if (idLugar) {
                     const lugarSele = arraylugares.find( l => l.id === idLugar);
                     busquedas.agregarHistorial(`${lugarSele.nombre} - ${lugarSele.nombreUnico}`)
                
                // Clima
                const clima = await busquedas.climaLugar(lugarSele.latitud, lugarSele.longitud);

                // Mostrar resultados
                console.log("\n Informacion de la ciudad\n")
                console.log("Ciudad:", lugarSele.nombre)
                console.log("Latitud", lugarSele.latitud)
                console.log("Longitud", lugarSele.longitud)
                console.log("Temperatura", clima.temperatura)
                console.log("Minima", clima.temp_min)
                console.log("Maxima", clima.temp_max)
                console.log("Como esta el clima:", clima.descripcion.green)
                }
            break;
            case 2:
            busquedas.historial = await busquedas.gethistorialCapitalizado();
            busquedas.historial.forEach( (elem, index) => {
                console.log(`${(index + 1 + ".").green} ${elem}`)
            })
            break;
        }

        if (opcion !== 0) {
            await pausa();
        }
    } while ( opcion !== 0)
    
}

main()
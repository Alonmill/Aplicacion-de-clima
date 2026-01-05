const axios = require('axios');
const { guardarHistorial, leerDB } = require('../helpers/guardar_leer_DB');

class Busqueda {
    historial = [];

    constructor() {
    }

    async gethistorialCapitalizado() {
        this.historial = await this.cargarHistorial();
        const nuevo = [];
        for (let elem of this.historial) {
            let valor = elem.split(" ").map( e => e[0].toUpperCase() + e.slice(1)).join(" ");
            nuevo.push(valor);
        }

        return nuevo;
    }

    get paramsMapbox() {
        return {
                "language": "es",
                "access_token": process.env.MAPBOX_KEY,
                "limit": 5,
                "proximity": "-73.990593,40.740121",
        }
    }

    async ciudad( lugar = "") {
        try {
             const instance = axios.create({
                baseURL: "https://api.mapbox.com/search/geocode/v6/forward",
                params: {
                    ...this.paramsMapbox,
                    "q": lugar
                }
             })
        
        const respuesta = await instance.get();
        return respuesta.data.features.map( l => ({
            id: l.id,
            nombre: l.properties.place_formatted,
            longitud: l.geometry.coordinates[0],
            latitud: l.geometry.coordinates[1],
            nombreUnico: l.properties.name,
        }))
        
        } catch (error) {
            console.log(error)
        }
    }


    async climaLugar( latitud, longitud ) {
        try {
            // const lat = latitud - 273.15;
            // const lon = longitud - 273.15;
            const instance  = axios.create({
            baseURL: "https://api.openweathermap.org/data/2.5/weather",
            params: {
                "appid": process.env.OPENWEATHER_KEY,
                lat: latitud,
                lon: longitud,
                lang: "es"
            }
            })

        const respuesta = await instance.get();
        let data = respuesta.data;
        return {
            descripcion: data.weather[0].description,
            temperatura: (data.main.temp - 273.15).toFixed(2) + "°C",
            temp_min: (data.main.temp_min - 273.15).toFixed(2) + "°C",
            temp_max: (data.main.temp_max - 273.15).toFixed(2) + "°C",
        }

        } catch (error) {
            console.log(error)
        }
    }

    agregarHistorial( lugar = "" ) {
        if ( !this.historial.includes(lugar.toLowerCase()) ) {
            this.historial.unshift(lugar.toLowerCase());
            guardarHistorial(this.historial);
        }
        this.historial = this.historial.slice(0, 6);
    }

    async cargarHistorial() {
        const valor = await leerDB();
        return valor;
    }

}




module.exports = Busqueda;

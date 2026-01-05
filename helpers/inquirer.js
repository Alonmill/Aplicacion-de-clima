const inquirer  = require('inquirer');
const prompt = inquirer.createPromptModule();
const color = require("@colors/colors")

const inquirerMenu = async() => {
    console.log("========================".green);
    console.log(" Seleccione una opcion".white);
    console.log("========================".green);

    const pregunta = [{
        type: "rawlist",
        name: "lista",
        message: "Que deseas hacer?",
        choices: [{
            name: `${"1.".blue} Buscar ciudad`, value: 1
        }, {
            name: `${"2.".blue} Historial`, value: 2
        }, {
            name: `${"0.".blue} Salir`, value: 0
        }
    ]
    }]

    const {lista} = await prompt(pregunta);
    return lista;
}

const listarLugares = async( lugares = [] ) => {
    const choices = lugares.map(l => ({
        name: l.nombre,
        value: l.id,
    }))

    choices.unshift({name: "0. Cancelar", value: 0});

    const pregunta = [{
        type: "rawlist",
        name: "nombres",
        message: "seleccione un lugar",
        choices
    }]

    const {nombres} = await prompt( pregunta );
    return nombres;
}


const leerInput = async( message ) => {
    const pregunta = [{
        type: "input",
        name: "mens",
        message,
        validate(value) {
            if (value.length === 0) {
                console.log("el mensaje es obligatorio");
            }

            return true;
        }
    }]

    const {mens} = await prompt(pregunta);
    return mens;
}

const pausa = async() => {
    const pregunta = [{
        type: "input",
        name: "enter",
        message: `Presione ${"Enter".red} para continuar`
    }]

    const {enter} = await prompt(pregunta);
    return enter;
}



module.exports = {
    leerInput,
    inquirerMenu,
    pausa,
    listarLugares
}
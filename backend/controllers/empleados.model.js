import  {ModeloDesempleados, ModeloEmpleados} from '../models/empleados.model.js';

ModeloEmpleados.create({
    name: "david",
    edad: 19,
    sueldo: 24000
},
{
    name: "leilany",
    edad: 19,       
    sueldo: 30000
})

ModeloDesempleados.create({
    name: "juancho",
    edad: 50,
    sueldo: 20000
})

export const test =  ()=> {
    console.log("funcion para llamar desde app.js")
}


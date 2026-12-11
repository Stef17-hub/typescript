"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const universidad_js_1 = require("./domain/types/universidad.js");
const api_client_js_1 = require("./services/api-client.js");
async function ejecutarPruebasModulo2() {
    const cliente = new api_client_js_1.ApiClient();
    console.log("=== 1. Prueba de Servicio Genérico (RespuestaAPI<T>) ===");
    const respEstudiantes = await cliente.obtenerRecurso("/estudiantes");
    if (respEstudiantes.exito) {
        console.log(`Estudiantes cargados (HTTP ${respEstudiantes.codigoEstado}):`);
        respEstudiantes.datos.forEach((est) => {
            console.log(` - [${est.id}] ${est.nombreCompleto} (${est.email})`);
        });
    }
    const respAsignaturas = await cliente.obtenerRecurso("/asignaturas");
    const respError = await cliente.obtenerRecurso("/inexistente");
    console.log(`Prueba error controlado (HTTP ${respError.codigoEstado}):`, respError.errores);
    console.log("\n=== 2. Prueba de Unión Discriminada (EstadoMatricula) ===");
    const estados = [
        {
            tipo: "ACTIVA",
            asignaturas: respAsignaturas.exito ? respAsignaturas.datos : [],
        },
        {
            tipo: "SUSPENDIDA",
            motivo: "Traslado de expediente temporal",
        },
        {
            tipo: "FINALIZADA",
            notaMedia: 8.75,
        },
    ];
    estados.forEach((estado) => {
        console.log((0, universidad_js_1.generarReporte)(estado));
    });
}
ejecutarPruebasModulo2();

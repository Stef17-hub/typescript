"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiClient = void 0;
// Datos simulados en memoria para representar respuestas de base de datos
const BASE_DATOS_SIMULADA = {
    "/estudiantes": [
        {
            id: "EST-001",
            nombreCompleto: "Laura Méndez",
            email: "laura.mendez@universidad.edu",
            expedienteActivo: true,
        },
        {
            id: "EST-002",
            nombreCompleto: "Carlos Navarro",
            email: "carlos.navarro@universidad.edu",
            expedienteActivo: false,
        },
    ],
    "/asignaturas": [
        {
            id: "ASIG-101",
            codigo: "TS-401",
            nombre: "Arquitectura de Software con TypeScript",
            creditos: 6,
        },
        {
            id: "ASIG-102",
            codigo: "BD-204",
            nombre: "Bases de Datos Relacionales",
            creditos: 6,
        },
    ],
};
class ApiClient {
    /**
     * Simula una petición asíncrona a un endpoint y garantiza que la respuesta
     * cumpla estrictamente con el contrato genérico RespuestaAPI<T>.
     */
    async obtenerRecurso(endpoint) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Validación 1: endpoint vacío o con formato inválido
                if (!endpoint || !endpoint.startsWith("/")) {
                    resolve({
                        codigoEstado: 400,
                        exito: false,
                        datos: null,
                        errores: ["El endpoint debe comenzar por '/' y no puede estar vacío."],
                    });
                    return;
                }
                const recurso = BASE_DATOS_SIMULADA[endpoint];
                // Validación 2: recurso inexistente en el almacén
                if (recurso === undefined) {
                    resolve({
                        codigoEstado: 404,
                        exito: false,
                        datos: null,
                        errores: [`Recurso no encontrado para el endpoint: ${endpoint}`],
                    });
                    return;
                }
                // Respuesta exitosa cumpliendo RespuestaAPI<T>
                resolve({
                    codigoEstado: 200,
                    exito: true,
                    datos: recurso,
                });
            }, 300);
        });
    }
}
exports.ApiClient = ApiClient;

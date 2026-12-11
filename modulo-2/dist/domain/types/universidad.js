"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generarReporte = generarReporte;
/**
 * Evalúa el estado de una matrícula mediante su discriminante 'tipo'
 * y genera un resumen descriptivo.
 */
function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA": {
            const listaNombres = estado.asignaturas.length > 0
                ? estado.asignaturas.map((a) => a.nombre).join(", ")
                : "Ninguna asignada";
            return `Matrícula ACTIVA (${estado.asignaturas.length} asignaturas): ${listaNombres}.`;
        }
        case "SUSPENDIDA":
            return `Matrícula SUSPENDIDA. Motivo registrado: ${estado.motivo}.`;
        case "FINALIZADA":
            return `Matrícula FINALIZADA con una nota media de ${estado.notaMedia.toFixed(2)}.`;
    }
}

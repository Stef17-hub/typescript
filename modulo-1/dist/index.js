"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const math_utils_js_1 = require("./math-utils.js");
// Conjunto de datos de prueba (incluye un valor atípico: 95.0)
const tiemposRespuestaMs = [12.4, 15.0, 11.8, 14.2, 95.0, 13.5];
// Caso límite: array vacío
const datosVacios = [];
console.log("=== Análisis Estadístico (Módulo 1) ===");
console.log("Dataset original:", tiemposRespuestaMs);
const media = (0, math_utils_js_1.calcularMedia)(tiemposRespuestaMs);
const mediana = (0, math_utils_js_1.calcularMediana)(tiemposRespuestaMs);
const datosNormales = (0, math_utils_js_1.filtrarAtipicos)(tiemposRespuestaMs, 20);
// Narrowing obligatorio: comprobamos null antes de formatear el número
console.log("Media:", media !== null ? `${media.toFixed(2)} ms` : "Sin datos");
console.log("Mediana:", mediana !== null ? `${mediana.toFixed(2)} ms` : "Sin datos");
console.log("Valores dentro del límite (±20 ms):", datosNormales);
// Verificamos que calcularMediana no alteró el orden del array original
console.log("Dataset tras calcular mediana (intacto):", tiemposRespuestaMs);
console.log("\n=== Prueba de Caso Límite (Array Vacío) ===");
console.log("Media vacío:", (0, math_utils_js_1.calcularMedia)(datosVacios));
console.log("Mediana vacío:", (0, math_utils_js_1.calcularMediana)(datosVacios));
console.log("Filtrado vacío:", (0, math_utils_js_1.filtrarAtipicos)(datosVacios, 10));

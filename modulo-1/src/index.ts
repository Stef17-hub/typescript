import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils.js";

// Conjunto de datos de prueba (incluye un valor atípico: 95.0)
const tiemposRespuestaMs: readonly number[] = [12.4, 15.0, 11.8, 14.2, 95.0, 13.5];

// Caso límite: array vacío
const datosVacios: readonly number[] = [];

console.log("=== Análisis Estadístico (Módulo 1) ===");
console.log("Dataset original:", tiemposRespuestaMs);

const media = calcularMedia(tiemposRespuestaMs);
const mediana = calcularMediana(tiemposRespuestaMs);
const datosNormales = filtrarAtipicos(tiemposRespuestaMs, 20);

// Narrowing obligatorio: comprobamos null antes de formatear el número
console.log("Media:", media !== null ? `${media.toFixed(2)} ms` : "Sin datos");
console.log("Mediana:", mediana !== null ? `${mediana.toFixed(2)} ms` : "Sin datos");
console.log("Valores dentro del límite (±20 ms):", datosNormales);

// Verificamos que calcularMediana no alteró el orden del array original
console.log("Dataset tras calcular mediana (intacto):", tiemposRespuestaMs);

console.log("\n=== Prueba de Caso Límite (Array Vacío) ===");
console.log("Media vacío:", calcularMedia(datosVacios));
console.log("Mediana vacío:", calcularMediana(datosVacios));
console.log("Filtrado vacío:", filtrarAtipicos(datosVacios, 10));
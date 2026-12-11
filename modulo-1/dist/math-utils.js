"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularMedia = calcularMedia;
exports.calcularMediana = calcularMediana;
exports.filtrarAtipicos = filtrarAtipicos;
/**
 * Calcula la media aritmética de un conjunto de números.
 * Devuelve null si el array está vacío para evitar resultados NaN.
 */
function calcularMedia(datos) {
    if (datos.length === 0) {
        return null;
    }
    const suma = datos.reduce((acumulador, valor) => acumulador + valor, 0);
    return suma / datos.length;
}
/**
 * Calcula la mediana estadística sin mutar el array original.
 * Devuelve null si el array está vacío.
 */
function calcularMediana(datos) {
    if (datos.length === 0) {
        return null;
    }
    // Creamos una copia antes de ordenar porque datos es readonly
    const ordenados = [...datos].sort((a, b) => a - b);
    const mitad = Math.floor(ordenados.length / 2);
    if (ordenados.length % 2 === 0) {
        return (ordenados[mitad - 1] + ordenados[mitad]) / 2;
    }
    return ordenados[mitad];
}
/**
 * Filtra los valores que se desvían de la media más allá del límite permitido,
 * devolviendo únicamente los datos considerados normales (no atípicos).
 */
function filtrarAtipicos(datos, limite) {
    const media = calcularMedia(datos);
    // Narrowing: TypeScript comprueba que media no sea null antes de restar
    if (media === null) {
        return [];
    }
    return datos.filter((valor) => Math.abs(valor - media) <= limite);
}

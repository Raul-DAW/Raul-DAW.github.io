/* Escribe una función que permita generar un número aleatorio entero entre un intervalo. Por
ejemplo azar(-5, 10). Salida: 3*/
function azar(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(azar(-5, 10));

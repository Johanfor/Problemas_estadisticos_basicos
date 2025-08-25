/*4. Dado un array de ventas mensuales de una tienda, 
encuentra cuántas ventas están por encima del promedio.*/
function contarVentas(ventas) {
    let suma = 0;
    for (let i = 0; i < ventas.length; i++) {
        suma += ventas[i];
    }
    let promedio = suma / ventas.length;
    let contador = 0;
    for (let i = 0; i < ventas.length; i++) {
        if (ventas[i] > promedio) {
            contador++;
        }
    }
    return contador;
}   
let ventas = [782500, 1047200, 25102569, 750500, 3207500, 150800];
let ventasPorEncimaPromedio = contarVentas(ventas);
console.log("Número de ventas por encima del promedio: " + ventasPorEncimaPromedio);

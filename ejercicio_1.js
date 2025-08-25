/*1. Tienes un array con las calificaciones de 10 estudiantes.
Calcula el promedio de todas las calificaciones.*/
function calcularPromedio(calificaciones) {
    let suma = 0;
    for (let i = 0; i < calificaciones.length; i++) {
        suma += calificaciones[i];
    }
    return suma / calificaciones.length;
}   
let calificaciones = [ 4.25, 3.80, 2.95, 4.90, 3.10,4.65, 2.75, 3.50, 4.00, 3.35];
let promedio = calcularPromedio(calificaciones);    
console.log("Este es el promedio de las calificaciones = " + promedio);

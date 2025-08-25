/*5. Tienes un array con las edades de un grupo de personas.Calcula la mediana 
(valor central cuando los datos están ordenados).*/
function calcularMediana(edades) {
    edades.sort((a, b) => a - b);
    let mitad = Math.floor(edades.length / 2);
    if (edades.length % 2 === 0) {
        return (edades[mitad - 1] + edades[mitad]) / 2;
    } else {
        return edades[mitad];
    }
}
let edades = [25, 30, 22, 28, 35, 40, 27];
let mediana = calcularMediana(edades);  
console.log("La mediana de las edades es: " + mediana);

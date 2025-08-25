/*3. Tienes un array con los colores favoritos de estudiantes.Cuenta cuántas veces aparece cada color.*/
function contarColor(colores) {     
    let conteoColores = {};
    for (let i = 0; i < colores.length; i++) {
        let color = colores[i];
        if (conteoColores[color]) {
            conteoColores[color]++;
        } else {
            conteoColores[color] = 1;
        }
    }
    return conteoColores;
}
let colores = ["rojo", "azul", "verde", "rojo", "amarillo", "azul", "rojo"];
let conteo = contarColor(colores);          
console.log("Conteo de colores: ", conteo);

    
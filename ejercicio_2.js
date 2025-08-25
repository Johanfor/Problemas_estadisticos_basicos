/*2. Dado un array de temperaturas registradas durante una semana, 
encuentra la temperatura máxima y mínima.*/
function encontrarTemp(temperaturas) {
    let tempMax = temperaturas[0];
    let tempMin = temperaturas[0];
    for (let i = 1; i < temperaturas.length; i++) {
        if (temperaturas[i] > tempMax) {
            tempMax = temperaturas[i];
        }
        if (temperaturas[i] < tempMin) {
            tempMin = temperaturas[i];
        }
    }
    return { max: tempMax, min: tempMin };
}
let temperaturas = [22, 19, 25, 30, 18, 24, 21];
let temperatura = encontrarTemp(temperaturas);
console.log("Temperatura máxima: " + temperatura.max);
console.log("Temperatura mínima: " + temperatura.min);

/**
 * Verifica si una cadena de texto es un palíndromo.
 * 
 * Una cadena es considerada un palíndromo si se lee igual de izquierda a derecha
 * que de derecha a izquierda, sin considerar mayúsculas y minúsculas.
 * 
 * @function palindromoChecker
 * @param {string} cadena - La cadena de texto a verificar si es un palíndromo.
 * @returns {void} Imprime en consola el resultado de la verificación (true o false).
 * 
 * @example
 * palindromoChecker("reconocer"); // Resultado: true
 * palindromoChecker("hola"); // Resultado: false
 * 
 * @note La función convierte la cadena a mayúsculas antes de hacer la comparación.
 * @note El resultado se imprime en la consola en lugar de ser retornado.
 */
// aqui ejecuta con un ejemplo la funcion

/*
* aqui fallrá la funcion por temas de alcances / scopes de la declaracion de la funcion
*/
// palindromoChecker("reconocer"); // Resultado: true
const palindromoChecker = cadena => {
    let result = undefined;
    let arregloDeCadena = cadena.toUpperCase().split('');
    for (let i in arregloDeCadena){
        if (arregloDeCadena.length % 2 === 0) {
            if (arregloDeCadena[i] === arregloDeCadena[arregloDeCadena.length - 1 - i]) {
                result = true;
            } else {
                result = false;
                break;
            }
        } else {
            if (i < Math.floor(arregloDeCadena.length / 2)) {
                if (arregloDeCadena[i] === arregloDeCadena[arregloDeCadena.length - 1 - i]) {
                    result = true;
                } else {
                    result = false;
                    break;
                }
            }
        }
    };

    return console.log(`Es palindromo?: ${result}`,"\n"); //false;
};
palindromoChecker('hola mundo');
palindromoChecker('ana');

function numeroPrimoChecker(numero) {
    let isPrimo = undefined;
    if(numero%2 == 0) {
        isPrimo = true;
    }
    return console.log(`Es primo: ${isPrimo}`);
}

numeroPrimoChecker(2);

const bubbleSort = arreglo => {
    let nuevoArreglo = [];
    for(let i = 1; i > arreglo.length; i++) {
        if( arreglo[arreglo.length - 2] < arreglo[i]){

        }
    }
    return nuevoArreglo.length === 0 ? undefined: nuevoArreglo;
}

bubbleSort([2, 5, 0, -1])
console.log([2, 5, 0, -1][-2])
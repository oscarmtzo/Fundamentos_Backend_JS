console.group('Mi grupo de impresiones');
console.log('esta es la primera impresion');

console.groupEnd();

/**
 * splice @function -  recorta el arreglo, empieza a contar e inserta el elemento al arreglo
 * 1 - @param {3}, empieza a contar desde el indice 0, se queda en la posición 3
 * 2 - @param {2}, elimina DOS elementos apartir de donde te quedaste, es inclusivo
 * 3 - @param {true} inserta 'true' apartir de la posicion 3, lo agrega hasta el último
 */
console.log(
    [1,'word', ['1', 2],true,true ].splice(3,2,false)
);
console.log(
    {'valor1': 'uno','valor2': 'dos'}['valor1']
);

/**
 *  agregar una nueva 'llave-valor'
 */
let attributeName = 'algo'
console.log(
    {}[attributeName]='valor nuevo'
) // 👉valor nuevo

// desestructurar objetos - sirve para recibir Dinámicamente parametros desde el cliente (HTTP) y no saber el valor pero poder insertarlo al viejo objeto sin conocer la llave del nuevo valor 
let {'valor1': v1} = {'valor1': 'uno'}
/**
 * variable_que_me_Interesa
 * Nuevo_nombre_de_variable @
 */
console.log(v1); //👉uno

/**
 * Spread Operator @opeador - en objetos sirve para asignar todos los valores de un objeto y evitar modificar el viejo objeto
 */
let nuevoObjeto = {
    ...{'valor1': 'uno'},
    'valor2': 'dos'
}

console.log(nuevoObjeto); // 👉{ valor1: 'uno', valor2: 'dos' }

// Asignar llave-valor usando variable y que queden con el nombre de la variable y su valor dentro de un objeto
let color = 'red';
let year = '2020';
console.log(
    {} = {color, year}
) //👉{ color: 'red', year: '2020' }

/**
 * in @operador - usado con un objeto, permite iterar un objeto utilizando Object.values({}) u Object.keys({})
 */
for(let i of Object.keys({ color: 'red', year: '2020' })){
    console.log(i)
} //👉 color \n year
for(let i of Object.values({ color: 'red', year: '2020' })){
    console.log(i)
} //👉 red \n 2020


/**
 * in @operador Recorrer valores de un arreglo usando operador of
 */
for(let i in ['uno',2, 'tres', 4]){
    console.log(i)
}//👇
// 0
// 1
// 2
// 3

/**
 * of @operador Recorrer valores de un arreglo usando operador of
 */
for(let i of ['uno',2, 'tres', 4]){
    console.log(i);
}//👇
// uno
// 2
// tres
// 4

const variableConFuncionAnonima = function () {

}

// sobrecargar funcion con nuevos atributos porque todo es un objeto en JS
variableConFuncionAnonima.color ="azul 💙";
variableConFuncionAnonima.subObjecto = { color: 'red', year: '2020' };
console.log(variableConFuncionAnonima.color);//👉azul 💙
console.log(variableConFuncionAnonima.subObjecto); //👉{ color: 'red', year: '2020' }

/**
 * Comportamiento parametrizado / callback @callback @param pasar una funcion hija como parametro de una funcion padre
 */
const primeraFuncion = (callback,subparametro) =>{
    console.log("hola desde la primera funcion");
    callback(subparametro);
    console.log("adios desde la primera funcion");
}

const segundaFuncion = (mensaje) => {
    console.log(mensaje);
}

primeraFuncion(segundaFuncion, "hola desde la segunda funcion");

(()=> console.log('hola desde el anonimato 👻'))()

/**
 * ENCAPSULAMIENTO
 * para evitar que se modifiquen o te equivoques se modifican de otra forma y tienen:
 * - METODOS PRIVADOS
 * - ATRIBUTOS PRIVADOS
 */

class Animal {
    #owner = "anyone"; //variable de tipo de privada 
    #born() {
        console.log('a new animal was born');
    } //metodo privado que solo puede ser ejecutado por metodos dentro de la clase
    constructor(name){
        /**
         * @property se usa @this - se pasa el valor del parametro para decirle que con this.propertyName se asigne el valor 
         */
        this.name = name;
        this.#owner = `Pet owner of ${this.name}`;
    }
    
    /**
     * @property variable que se puede acceder por todas las instancias  
     */
    static performance = 10; 

    /**
     * static @function - soolo existe dentro de la clase y no puede ser accesible desde fuera 
     * @returns 
     */
    static exist() {
        return true;
    }

    /**
     * @function esta funcion si pude ser accesido desde la instancia 
     */
    breathe () {
        console.log("breathing")
    }

    get ownership(){
        return this.#owner;
    }

    set changeOwner(owner){
        this.#owner = owner;
    }
}
const caballito = new Animal('Spirit');

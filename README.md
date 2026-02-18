# Fundamentos de JavaScript

- si no usamos el `;` despues de cada fin de sentencia en JavaScript  no se crea de manera adecuada el AST - Abstract Syntax Tree
  ```javascript
  console.log("Hola mundo");
  ```
  ```javascript
  // REPL de Node.js
  > console.log("Hola");
    //Hola
    //undefined ➡️ imprime tmabien "undefined" porque es una funcion que solo imprime pero no devuelve ningun valor
  ```
  ```javascript
  // impresion de grupo con identación o "tab" en consola 
    console.group('Mi grupo de impresiones');
    console.log('esta es la primera impresion');

    console.groupEnd();
    //Mi grupo de impresiones
    //  esta es la primera impresion

  ```

## Tarea 1 / Laboratorio 1

![Lab 1](./img/LabI.png)

## Visualizando el CallStack del Runtime de JavaScript para entender los callbacks

[JSFlow - visualizador de callstack, event Loop y queues](https://jsflow.info/examples/promises-basic?hl=es)

<iframe src="https://jsflow.info/examples/promises-basic?hl=es" width="100%" height="800"></iframe>
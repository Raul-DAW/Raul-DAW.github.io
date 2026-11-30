/*Ejemplo 1*/
console.log("Ejemplo 1");

let html = "<html><body><h1 class=\"h1 font text\">Formacion tecnica</h1></body></html>";

let expression = new RegExp(/<h1.*class=".*">.*<\/h1>/);
let result = expression.exec(html);

console.log(result);
console.log("");


/*Ejemplo 2*/
console.log("Ejemplo2");

let htm = "<html><body><h1 class=\"h1 font text\">Formacion tecnica</h1></body></html>";

let expressionn = new RegExp(/<h1.*class="(.*)".*>.*<\/h1>/);

let resultt = expressionn.exec(htm);

console.log(resultt[1]);
console.log("");


/*Ejemplo 3*/
console.log("Ejemplo3");

let htmll = "<html><body><h1 class=\"h1 font text\">Formacion tecnica</h1></body></html>";

let expressio = new RegExp(/<h1.*class=".*">(.*)<\/h1>/);

let resul = expressio.exec(htmll);

console.log(resul[1]);

/* Ejemplo 4 */
console.log("Ejemplo 4");

let codigoHTML = "<html><body><h1 class=\"h1 font text\">Formacion tecnica</h1></body></html>";

let patron = new RegExp(/<h1.*class=".*">(?<contenido>.*)<\/h1>/);

let coincidencia = patron.exec(codigoHTML);

console.log(coincidencia.groups.contenido);

/* Ejemplo 5 */
console.log("Ejemplo 5");

let phone = new RegExp(/\+34\s?([0-9]+)\s?([0-9]+)\s?([0-9]+)/);

let isValid = phone.exec("+34 600 123 456");

console.log(isValid !== null);


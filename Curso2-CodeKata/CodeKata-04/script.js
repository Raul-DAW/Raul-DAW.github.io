
/*Ejemplo 1*/
console.log("Ejemplo 1");
let limit = 3;

do {
    limit--;
} while (limit > 0);

console.log("He acabado el bucle");

/*Ejemplo 2*/
console.log("Ejemplo 2=>Bucle infinito");
console.log("No lo ejecuto para no sobrecargar");
/*
let limite = 3;

do {
    console.log(limite--);
} while (limite < 3);
*/

/*Ejemplo 3*/
console.log("Ejemplo 3=>Bucle for of y for in");
console.log("");
console.log("Ejemplo 3.1->for in");
let fruit = {a:"orange", b:"lemon", c:"grape"};

for (let elen in fruit) {
    console.log(fruit[elen]);
}

console.log("Ejemplo 3.2->for of");
let fruits = ["orange", "lemon", "grape"];

for (let elem of fruits) {
    console.log(elem);
}

console.log("Otra forma");
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

/*Ejemplo 4*/
console.log("Ejemplo 4");

let fruitss = new Set(["orange", "lemon", "grape"]);

for (let elem of fruitss) {
    console.log(elem);
}

/*Ejemplo 5*/
console.log("Ejemplo 5=>Bucle for");
let vegetables = ["orange", "lemon", "grape"];

for (let a = 0; a < vegetables.length; a++) {
    if(vegetables[a] == "lemon"){
       console.log(vegetables[a]);
       break;
    }

    console.log(fruits[a]);
}


let myOptions= new Set(["orange", "watermelon", "banana"]);
for (let element of vegetables) {
    if(myOptions.has(element)){
     break;   
    } else{
        continue;
    }
}


// operadores aritmeticos:
// + - * /
// modulo % (no es tanto por ciento!) -> resto de una division 10%3 es 1, porque 10/3=3 y sobra 1
// util para saber por ejemplo si un numero es par o no
// si el resto de dividir entre 2 es cero, es numero PAR
// esto mismo en codigo usa un condicional (if)

// CONDICIONALES IF...ELSE (si, entonces, si no)
/*let miNumero = 50;

// si el resto de dividir el numero entre 2 es cero, es numero PAR
if (miNumero % 2 == 0) {
  document.write(miNumero + " es un número par! <br>");
} else {
  document.write(miNumero + " es un número impar! <br>");
}*/

// otro condicional con texto:
/*
let miNombre = prompt("Cómo te llamas?");
// toLowerCase() -> pasar a minusculas
// toUpperCase() -> pasar a mayúsculas
if (miNombre == "Carlitos") {
  document.write("te llamas Carlitos");
} else {
  document.write("no te llamas Carlitos, te llamas " + miNombre);
}*/

// NOMENCLATURAS EN PROGRAMACION **********************************************
// 1- nomenclatura camelCase para Javascript es la principal
// significaQueEmpezamosLaVariableConMinusculaYDespuesSoloLaPrimeraEnMayuscula
// todo junto sin espacios

// 2- todas mayusculas o todas minusculas, upperCase y lowerCase
// en teoria las constantes (que son variables que no cambian de valor) se escriben en mayúsculas
const PI = 3.1416;
const nombre = "Pitagoras";

// 3- en CSS se usa kebab-case se-llama-asi-porque-es-como-una-barra-de-kebab
// usa el guion PERO está PROHIBIDO en javascript
// en JS el guión es solo para restar
// en JS hay que pasar las propiedades de CSS a camelCase. Ejemplo:
// text-align seria textAlign

// 4- snake_case: separa palabras con guión bajo.

// 5- PascalCase: igual que camelCase pero la primera va en mayúsculas
// se usa para nombrar clases. Ejemplo: Math

// nomenclatura variables:
// no pueden empezar por numero ni signos (excepto los 2 de abajo)
// deben empezar por: letra, o bien _ (guion bajo), o $
// y no deben usar palabras reservadas del lenguaje javascript

/* PENDIENTE PROXIMO DIA
- basico basico -
- diferencia entre == y ===
- ambito de las variables 
- diferencia let, const y var
- operadores logicos OR y AND

- extra plus -
-> SWICH
-> bucles for (y while?)
-> otro dia: is not a number (NaN)
*/

// casos intermedios con if..else
/* pedir un numero (año nacimiento): 
Generación Silenciosa: 1928 – 1945
Baby Boomers: 1946 – 1964
Generación X: 1965 – 1980
Millennials (Generación Y): 1981 – 1996
Generación Z: 1997 – 2012
Generación Alfa: 2013 en adelante
EXTRA: si el numero es mayor de 2026, o bien el número es menor de 1906, no hacemos ninguna comprobacion y damos un mensaje de error
*/

let anio = parseInt(prompt("año de nacimiento?"));

// comprobacion previa de que no sea error el año
if (anio > 2026) {
  document.write("aún no has nacido!");
} else if (anio < 1906) {
  document.write("cual es tu secreto de eterna juventud?");
} else {
  if (anio >= 2013) {
    document.write("eres generación ALFA");
  } else if (anio >= 1997) {
    document.write("eres generación Z");
  } else if (anio >= 1981) {
    document.write("eres generación Millenial");
  } else if (anio >= 1965) {
    document.write("eres generación X");
  } else if (anio >= 1946) {
    document.write("eres generación Baby Boomers");
  } else if (anio >= 1928) {
    document.write("eres generación silenciosa");
  } else {
    document.write("eres demasiado viej@, muajaja!");
  }
}

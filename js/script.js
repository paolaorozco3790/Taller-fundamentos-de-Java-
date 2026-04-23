
// 1. VARIABLES
let estudiante = "Paola";
let anios = 28;
let estaAprendiendoJS = true;

console.log("=== VARIABLES ===");
console.log("Estudiante:", estudiante);
console.log("Edad:", anios);
console.log("¿Está aprendiendo JavaScript?:", estaAprendiendoJS);

// 2. TIPOS DE DATOS
let hobbiesFavoritos = ["Leer", "Cocinar", "Escuchar música", "Caminar", "Viajar"];

let articulo = {
  nombre: "Teclado mecánico",
  precio: 185000,
  disponible: false
};

console.log("=== TIPOS DE DATOS ===");
console.log("Hobbies favoritos:", hobbiesFavoritos);
console.log("Artículo:", articulo);

// 3. CONDICIONALES
let edadUsuario = 17;

console.log("=== CONDICIONALES ===");

if (edadUsuario >= 18) {
  console.log("Eres mayor de edad");
} else {
  console.log("Eres menor de edad");
}

// 4. CICLOS
console.log("=== CICLO FOR ===");

for (let numero = 1; numero <= 20; numero++) {
  console.log("Número:", numero);
}

// 5. FUNCIONES
console.log("=== FUNCIONES ===");

function calcularSuma(valor1, valor2) {
  let total = valor1 + valor2;
  return total;
}

let sumaObtenida = calcularSuma(12, 7);
console.log("La suma es:", sumaObtenida);

// 6. MINI RETO FINAL - CALCULADORA
console.log("=== CALCULADORA BÁSICA ===");

function operacionSumar(x, y) {
  return x + y;
}

function operacionRestar(x, y) {
  return x - y;
}

function operacionMultiplicar(x, y) {
  return x * y;
}

function operacionDividir(x, y) {
  if (y === 0) {
    return "No se puede dividir entre cero";
  }
  return x / y;
}

let dato1 = 20;
let dato2 = 4;

console.log("Primer valor:", dato1);
console.log("Segundo valor:", dato2);
console.log("Suma:", operacionSumar(dato1, dato2));
console.log("Resta:", operacionRestar(dato1, dato2));
console.log("Multiplicación:", operacionMultiplicar(dato1, dato2));
console.log("División:", operacionDividir(dato1, dato2));
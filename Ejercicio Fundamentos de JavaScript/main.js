
function print(ejercicio) {
    return console.log(ejercicio);
}

//TAREA 1
const nombre = "Nicolás"

function ejercicio1() {
    nombre = "Pepe"
}

function ejercicio2() {
    if(true){
        var contador = 50
        print(contador)
    }
    print(contador)
}

function ejercicio3() {
    if (true){
        let contador = 50
        print(contador)
    }
    print(contador)
}

//TAREA 2
function ejercicioA(){
    let productosInventario = Object();
    for(let i=1; i<=5; i++) {
        let producto = "producto_" + i;
        productosInventario[producto] = i*10;
    }
    return productosInventario
}

let productos = Object.entries(ejercicioA())

function ejercicioB(){
    productos.forEach(([producto, valor]) => {
        console.log(`El producto ${producto} tiene stock de ${valor}.`)
    })
}

//Temporizador
let tiempoActual = 1;
let intervalo;

function intervaloInicio() {
    intervalo = setInterval(() => {
        if (tiempoActual != 10) {
            print(tiempoActual);
            tiempoActual++;
        } else {
            tiempoActual = 1;
            console.log("el conteo ha finalizado!")
            clearInterval(intervalo)
        }
    }, 2000);
}
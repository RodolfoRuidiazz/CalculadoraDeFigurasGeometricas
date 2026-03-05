function mostrarResultado(texto){

document.getElementById("resultado").innerText = texto;

}

function validar(valor){

if(valor === "" || valor <= 0){

mostrarResultado("⚠️ Ingresa un número válido");

return false;

}

return true;

}

/* CUADRADO */

function perimetroCuadrado(){

let lado = document.getElementById("ladoCuadrado").value;

if(!validar(lado)) return;

mostrarResultado("Perímetro: " + (lado*4));

}

function areaCuadrado(){

let lado = document.getElementById("ladoCuadrado").value;

if(!validar(lado)) return;

mostrarResultado("Área: " + (lado*lado));

}

/* RECTANGULO */

function perimetroRect(){

let b = document.getElementById("baseRect").value;

let h = document.getElementById("alturaRect").value;

if(!validar(b) || !validar(h)) return;

mostrarResultado("Perímetro: " + (2*b + 2*h));

}

function areaRect(){

let b = document.getElementById("baseRect").value;

let h = document.getElementById("alturaRect").value;

if(!validar(b) || !validar(h)) return;

mostrarResultado("Área: " + (b*h));

}

/* TRIANGULO */

function areaTri(){

let b = document.getElementById("baseTri").value;

let h = document.getElementById("alturaTri").value;

if(!validar(b) || !validar(h)) return;

mostrarResultado("Área: " + ((b*h)/2));

}

/* CIRCULO */

function perimetroCir(){

let r = document.getElementById("radio").value;

if(!validar(r)) return;

mostrarResultado("Circunferencia: " + (2*Math.PI*r).toFixed(2));

}

function areaCir(){

let r = document.getElementById("radio").value;

if(!validar(r)) return;

mostrarResultado("Área: " + (Math.PI*r*r).toFixed(2));

}
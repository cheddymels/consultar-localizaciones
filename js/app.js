let consultas = [];

function guardarConsulta() {

let usuario = document.getElementById("usuario").value;
let localizacion = document.getElementById("localizacion").value;

let consulta = {
usuario: usuario,
lugar: localizacion
};

consultas.push(consulta);

localStorage.setItem("consultas", JSON.stringify(consultas));

mostrarHistorial();

}

function mostrarHistorial() {

let datos = localStorage.getItem("consultas");

let historial = JSON.parse(datos);

let lista = document.getElementById("historial");

lista.innerHTML = "";

historial.forEach(item => {

let li = document.createElement("li");

li.textContent = item.usuario + " consultó " + item.lugar;

lista.appendChild(li);

});

}
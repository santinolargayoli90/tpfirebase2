import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";

import { getDatabase,ref,push,onValue} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";



const firebaseConfig = {
    apiKey: "AIzaSyARuii9degEwPho-tr1KsNxAX3GonKPXyY",
    authDomain: "sl-phones.firebaseapp.com",
    databaseURL: "https://sl-phones-default-rtdb.firebaseio.com",
    projectId: "sl-phones",
    storageBucket: "sl-phones.firebasestorage.app",
    messagingSenderId: "604989841007",
    appId: "1:604989841007:web:b729584585a2bd6da7b79a",
    measurementId: "G-V37H2ZWWQH"
  };

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const celularesRef = ref(db, "celulares");

const formulario = document.getElementById("formulario-celular");
const codigo = document.getElementById("codigo");
const marca = document.getElementById("marca");
const modelo = document.getElementById("modelo");
const almacenamiento = document.getElementById("almacenamiento");
const precio = document.getElementById("precio");

const mensaje = document.getElementById("mensaje");
const listaCelulares = document.getElementById("lista-celulares");

const buscar = document.getElementById("buscar");
const btnlimpiar = document.getElementById("limpiar");

let celulares = [];

formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const nuevoCelular = {
        codigo: codigo.value,
        marca: marca.value,
        modelo: modelo.value,
        almacenamiento: almacenamiento.value,
        precio: Number(precio.value)
    };

    try {

     
        await push(celularesRef, nuevoCelular);

        mensaje.textContent = "Celular guardado correctamente.";

        formulario.reset();

    } catch (error) {

        mensaje.textContent = "Error al guardar el celular.";

        console.log(error);

    }

});


 
btnlimpiar.onclick = function(){
    let p = document.querySelector('#cg')
    let inputbuscar = document.querySelector('#buscar')
    let celularesRef = ref(db, 'celulares');
    onValue(celularesRef, (datos) => {
        console.log(datos)
        //Obtenemos la información de los celulares
        let celular = datos.val();
        console.log(celular)
        //Limpiamos la lista antes de actualizarla
        p.textContent = ''
        //Recorremos los datos obtenidos de los celulares
        for (let id in celular) {
        if (inputbuscar.value == celular[id].marca) {
            p.textContent = 'celular/modelo encontrado: '+ celular[id].marca + ' ' + celular[id].modelo +  " El precio es "+ celular [id]. precio + ""
        }
            
        }
    
    })
}
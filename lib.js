console.log("JavaScript funcionando");


var mensaje =
    "Bienvenidos, a  un blog acerca de VALORANT";

alert(mensaje);

var mensajeBienvenida =
    document.getElementById("mensajeBienvenida");

mensajeBienvenida.textContent = mensaje;


var fechaTexto =
    document.getElementById("fechaActual");

function mostrarFechaActual() {

    var fecha = new Date();

    fechaTexto.textContent =
        "Fecha: " + fecha.toLocaleDateString();
}

mostrarFechaActual();


var relojTexto =
    document.getElementById("relojActual");

function mostrarHoraActual() {

    var hora = new Date();

    relojTexto.textContent =
        "Hora: " + hora.toLocaleTimeString();
}

mostrarHoraActual();

setInterval(mostrarHoraActual, 1000);


function cambiarMensaje() {

    var mensajes = [
        "Jett es una buena opción para jugadores rápidos.",
        "Phoenix es ideal para quienes prefieren jugar de forma agresiva.",
        "Sage es excelente para apoyar y proteger al equipo.",
        "Omen funciona muy bien para crear estrategias y confundir al rival."
    ];

    var numero =
        Math.floor(Math.random() * mensajes.length);

    var mensajeValorant =
        document.getElementById("mensajeValorant");

    mensajeValorant.textContent =
        mensajes[numero];
}
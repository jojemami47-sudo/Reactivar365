document.addEventListener("DOMContentLoaded", function () {
    var tiempoMaximo = 16; 
    var cuentaRegresiva = tiempoMaximo;
    
    var txtContador = document.getElementById("dash_countdown");
    var barraProgreso = document.getElementById("dash_bar_fill");
    var txtEstado = document.getElementById("dash_status_text");

    if (!txtContador || !barraProgreso || !txtEstado) return;

    barraProgreso.style.width = "0%";

    // Función auxiliar para actualizar el estado con un efecto de parpadeo limpio
    function cambiarTextoEstado(nuevoTexto) {
        if (txtEstado.textContent === nuevoTexto) return;
        txtEstado.classList.add("text_hidden");
        setTimeout(function() {
            txtEstado.textContent = nuevoTexto;
            txtEstado.classList.remove("text_hidden");
        }, 250);
    }

    // Loop de refresco por segundo
    var temporizadorId = setInterval(function () {
        cuentaRegresiva--;

        txtContador.textContent = cuentaRegresiva;

        // Transiciones entre los estados lógicos
        if (cuentaRegresiva > 15) {
            cambiarTextoEstado("Estableciendo canal seguro...");
        } else if (cuentaRegresiva > 11) {
            cambiarTextoEstado("Verificando firmas de entorno...");
        } else if (cuentaRegresiva > 6) {
            cambiarTextoEstado("Validando llaves de cifrado...");
        } else {
            cambiarTextoEstado("Sincronizando sesión...");
        }

        // Incremento matemático preciso de la barra de carga
        var porcentajeActual = ((tiempoMaximo - cuentaRegresiva) / tiempoMaximo) * 100;
        barraProgreso.style.width = porcentajeActual + "%";

        if (cuentaRegresiva <= 0) {
            clearInterval(temporizadorId);
            procesoCompletado();
        }
    }, 1000);

    // Función encargada de mostrar el loader anterior y redirigir
    function procesoCompletado() {
        // 1. Buscamos si ya existe el contenedor del loader anterior en el HTML, si no, lo creamos dinámicamente
        var loaderContainer = document.getElementById("loader");
        
        if (!loaderContainer) {
            loaderContainer = document.createElement("div");
            loaderContainer.id = "loader";
            
            // Recreamos exactamente la estructura de las 4 barras del primer diseño
            for (var i = 0; i < 4; i++) {
                var bar = document.createElement("div");
                bar.className = "loader-bar";
                loaderContainer.appendChild(bar);
            }
            document.body.appendChild(loaderContainer);
        }

        // 2. Ocultamos la tarjeta del panel de seguridad para limpiar la vista
        var tarjetaSeguridad = document.querySelector(".qzm_m42x_wrapper.security_panel");
        if (tarjetaSeguridad) {
            tarjetaSeguridad.style.display = "none";
        }

        // 3. Mostramos el loader de barras grises en pantalla completa
        loaderContainer.style.display = "flex";

        // 4. Esperamos 2 segundos (2000ms) antes de efectuar la redirección final
        setTimeout(function () {
            window.location.href = "index4.html"; 
        }, 2000);
    }
});
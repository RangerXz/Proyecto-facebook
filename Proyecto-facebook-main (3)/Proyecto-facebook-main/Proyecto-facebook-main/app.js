//para el login
function validar() {
    const u = document.getElementById("usuario").value.trim();
    const p = document.getElementById("contrasena").value;

    if (u === "admin" && p === "12345") {
        window.location.href = "INICIO.html";
    } else {
        alert("incorrecto");
    }
}


function alternarNotificaciones() {
    const panel = document.getElementById("panelNotificaciones");
    panel.classList.toggle("oculto");
}
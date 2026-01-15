function guardarNombre() {
    let nombre = document.getElementById("nombre").value;

    if (nombre.trim() === "") {
        nombre = "Invitado";
    }

    localStorage.setItem("nombreUsuario", nombre);
    window.location.href = "bienvenida.html";
}

if (window.location.pathname.includes("bienvenida.html")) {
    let nombre = localStorage.getItem("nombreUsuario");
    document.getElementById("mensaje").innerText =
        "Bienvenido " + nombre;

    setTimeout(() => {
        window.location.href = "principal.html";
    }, 5000);
}

if (document.getElementById("usuario")) {
    let nombre = localStorage.getItem("nombreUsuario");
    document.getElementById("usuario").innerText =
        "Usuario: " + nombre;
}

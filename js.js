// JavaScript Document
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

/* AGREGAR */
function agregar(nombre, precio) {
    carrito.push({nombre, precio});
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

/* MOSTRAR */
function mostrarCarrito() {
    let lista = document.getElementById("lista-carrito");
    if (!lista) return;

    lista.innerHTML = "";
    let total = 0;

    carrito.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.nombre + " - $" + item.precio;
        lista.appendChild(li);
        total += item.precio;
    });

    let totalTexto = document.getElementById("total");
    if (totalTexto) totalTexto.textContent = "Total: $" + total;
}

/* CANCELAR */
function vaciarCarrito() {
    carrito = [];
    localStorage.removeItem("carrito");
    mostrarCarrito();
}

/* CONFIRMAR */
function confirmarPedido() {
    let nombre = document.getElementById("nombre").value;
    let direccion = document.getElementById("direccion").value;
    let telefono = document.getElementById("telefono").value;
    let mensaje = document.getElementById("mensaje");

    if (nombre === "" || direccion === "" || telefono === "") {
        mensaje.textContent = "Completa todos los campos";
        mensaje.style.color = "red";
        return;
    }

    if (carrito.length === 0) {
        mensaje.textContent = "No hay productos en el carrito";
        mensaje.style.color = "red";
        return;
    }

    mensaje.textContent = "Pedido confirmado, gracias " + nombre;
    mensaje.style.color = "green";

    carrito = [];
    localStorage.removeItem("carrito");
    mostrarCarrito();
}

/* CARGAR */
document.addEventListener("DOMContentLoaded", () => {
    mostrarCarrito();
});
document.addEventListener("click", function(e) {
    let carrito = document.getElementById("carrito");
    let boton = document.querySelector(".btn-carrito");

    if (!carrito.contains(e.target) && !boton.contains(e.target)) {
        carrito.classList.remove("activo");
    }
});
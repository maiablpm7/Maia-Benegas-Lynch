const boton = document.getElementById('boton');
const menu = document.getElementById('menu');

boton.addEventListener('click', () => {
    menu.classList.toggle('menuvisible');
    boton.classList.toggle('menuvisible');
});

// reserva
const formulario = document.getElementById("formulario");
const mensajeExito = document.getElementById("mensaje-exito");
const mensajeError = document.getElementById("mensaje-error");

if (formulario) {

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        const sucursal = document.getElementById("sucursal").value;
        const fecha = document.getElementById("fecha").value;
        const horario = document.getElementById("horario").value;
        const personas = document.getElementById("personas").value;

        mensajeError.style.display = "none";
        mensajeExito.style.display = "none";

        if (!sucursal || !fecha || !horario || !personas) {

            mensajeError.style.display = "block";

            setTimeout(() => {
                mensajeError.style.display = "none";
            }, 3000);

            return;
        }

        mensajeExito.style.display = "block";

        setTimeout(() => {
            mensajeExito.style.display = "none";
        }, 3000);

        formulario.reset();

    });

}

// Obtener carrito guardado
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Contador del carrito
const contador = document.getElementById("contador-carrito");

if (contador) {
    contador.textContent = carrito.length;
}

// Agregar productos al carrito
const botones = document.querySelectorAll(".btn-carrito");

botones.forEach(boton => {

    boton.addEventListener("click", () => {

        const producto = boton.closest(".producto");

        if (!producto) return;

        const nombre = producto.querySelector("h2")?.textContent || "";
        const precio = producto.querySelector("p")?.textContent || "";
        const imagen = producto.querySelector("img")?.src || "";

        carrito.push({
            nombre,
            precio,
            imagen
        });

        localStorage.setItem("carrito", JSON.stringify(carrito));

        if (contador) {
            contador.textContent = carrito.length;
        }

        // Mensaje de agregado
        const mensaje = producto.querySelector(".mensaje-carrito");

        if (mensaje) {
            mensaje.style.display = "block";

            setTimeout(() => {
                mensaje.style.display = "none";
            }, 3000);
        }

    });

});

// Mostrar productos en carrito.html
const contenedor = document.getElementById("productos-carrito");

if (contenedor) {
    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
    } else {
        carrito.forEach(producto => {

            contenedor.innerHTML += `
                <article class="producto">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                    <h2>${producto.nombre}</h2>
                    <p>${producto.precio}</p>
                </article>
            `;

        });

    }

}

// Mostrar total
const total = document.getElementById("total");

if (total) {

    let suma = 0;

    carrito.forEach(producto => {

        suma += Number(
            producto.precio
                .replace("$", "")
                .replace(/\./g, "")
                .replace(",00", "")
                .trim()
        );

    });

    total.textContent = `Total: $${suma.toLocaleString("es-AR")}`;

}

// Vaciar carrito
const btnVaciar = document.getElementById("vaciar-carrito");

if (btnVaciar) {

    btnVaciar.addEventListener("click", () => {

        localStorage.removeItem("carrito");

        location.reload();

    });

}

// BUSCADOR
const formularioBuscador = document.querySelector(".buscador form");
const buscador = document.getElementById("buscador");
const productos = document.querySelectorAll(".producto");

formularioBuscador.addEventListener("submit", function (e) {

    e.preventDefault();

    const texto = buscador.value.toLowerCase();

    productos.forEach(producto => {

        const nombre = producto.querySelector("h2").textContent.toLowerCase();

        if (nombre.includes(texto)) {
            producto.style.display = "";
        } else {
            producto.style.display = "none";
        }

    });

});
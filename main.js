const productos = [
    {
        id: 1,
        nombre: "Alfajor clásico",
        precio: 8
    },
    {
        id: 2,
        nombre: "Alfajor blanco",
        precio: 9
    },
    {
        id: 3,
        nombre: "Alfajor de maicena",
        precio: 7
    },
    {
        id: 4,
        nombre: "Alfajor especial",
        precio: 10
    }
];

let carrito = [];

let totalSellos = 0;

let cupones = [];


const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
const mensajeCarrito = document.getElementById("mensaje-carrito");
const botonConfirmar = document.getElementById("confirmar-pedido");

const elementoSellos = document.getElementById("total-sellos");
const mensajeSellos = document.getElementById("mensaje-sellos");
const botonCanjear = document.getElementById("canjear-cupon");
const mensajeCupon = document.getElementById("mensaje-cupon");
const listaCupones = document.getElementById("lista-cupones");


document.querySelectorAll("[data-agregar]").forEach(boton => {

    boton.addEventListener("click", () => {

        const idProducto = Number(boton.dataset.agregar);

        const producto = productos.find(p => p.id === idProducto);

        if (!producto) return;

        const productoExistente = carrito.find(p => p.id === idProducto);

        if (productoExistente) {

            productoExistente.cantidad++;

        } else {

            carrito.push({
                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: 1
            });

        }

        mensajeCarrito.textContent =
            producto.nombre + " agregado al carrito.";

        mensajeCarrito.className = "mt-3 text-success";

        actualizarCarrito();

    });

});



function actualizarCarrito() {

    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {

        listaCarrito.innerHTML = "<p>Tu carrito está vacío.</p>";

    } else {

        carrito.forEach(producto => {

            const subtotal = producto.precio * producto.cantidad;

            const elemento = document.createElement("div");

            elemento.className =
                "d-flex flex-wrap justify-content-between align-items-center border-bottom py-3 gap-2";

            elemento.innerHTML = `
                <div>
                    <strong>${producto.nombre}</strong>

                    <p class="mb-0">
                        Bs ${producto.precio.toFixed(2)} x ${producto.cantidad}
                    </p>

                    <small>
                        Subtotal: Bs ${subtotal.toFixed(2)}
                    </small>
                </div>

                <div class="d-flex align-items-center gap-2">

                    <button class="btn btn-outline-secondary btn-sm"
                        data-accion="restar" data-id="${producto.id}">
                        -
                    </button>

                    <span>${producto.cantidad}</span>

                    <button class="btn btn-outline-secondary btn-sm"
                        data-accion="sumar" data-id="${producto.id}">
                        +
                    </button>

                    <button class="btn btn-danger btn-sm"
                        data-accion="eliminar" data-id="${producto.id}">
                        Eliminar
                    </button>

                </div>
            `;

            listaCarrito.appendChild(elemento);

        });

    }


    const cantidadTotal = carrito.reduce(
        (suma, producto) => suma + producto.cantidad, 0
    );


    const importeTotal = carrito.reduce(
        (suma, producto) =>
            suma + producto.precio * producto.cantidad, 0
    );

    contadorCarrito.textContent = cantidadTotal;

    totalCarrito.textContent = "Bs " + importeTotal.toFixed(2);

}



listaCarrito.addEventListener("click", evento => {

    const boton = evento.target.closest("button[data-accion]");

    if (!boton) return;

    const idProducto = Number(boton.dataset.id);

    const accion = boton.dataset.accion;

    const producto = carrito.find(p => p.id === idProducto);

    if (!producto) return;

    if (accion === "sumar") {

        producto.cantidad++;

    } else if (accion === "restar") {

        producto.cantidad--;

        if (producto.cantidad <= 0) {

            carrito = carrito.filter(p => p.id !== idProducto);

        }

    } else if (accion === "eliminar") {

        carrito = carrito.filter(p => p.id !== idProducto);

    }

    mensajeCarrito.textContent = "";

    actualizarCarrito();

});



botonConfirmar.addEventListener("click", () => {


    if (carrito.length === 0) {

        mensajeCarrito.textContent =
            "No puedes confirmar un pedido porque el carrito está vacío.";

        mensajeCarrito.className = "mt-3 text-danger";

        return;

    }

    const total = carrito.reduce(
        (suma, producto) =>
            suma + producto.precio * producto.cantidad, 0
    );


    const sellosGanados = carrito.reduce(
        (suma, producto) => suma + producto.cantidad, 0
    );


    totalSellos += sellosGanados;


    actualizarSellos();


    mensajeCarrito.textContent =
        "¡Pedido confirmado! Total: Bs " + total.toFixed(2) +
        ". Has ganado " + sellosGanados + " sellos.";

    mensajeCarrito.className = "mt-3 text-success";


    mensajeSellos.textContent =
        "¡Has ganado " + sellosGanados +
        " sellos por tu compra!";

    mensajeSellos.className = "text-success";


    carrito = [];

    actualizarCarrito();

});


function actualizarSellos() {

    elementoSellos.textContent = totalSellos;

}


function actualizarCupones() {

    listaCupones.innerHTML = "";

    if (cupones.length === 0) {

        listaCupones.innerHTML = "<p>Aún no tienes cupones.</p>";

        return;

    }

    cupones.forEach(cupon => {

        const elemento = document.createElement("div");

        elemento.className = "alert alert-success";

        elemento.textContent =
            "Cupón generado: " + cupon.codigo +
            " - Descuento del " + cupon.descuento + "%";

        listaCupones.appendChild(elemento);

    });

}



botonCanjear.addEventListener("click", () => {

    if (totalSellos < 8) {

        mensajeCupon.textContent =
            "No tienes suficientes sellos. Necesitas 8 para canjear.";

        mensajeCupon.className = "mt-3 text-danger";

        return;

    }

    totalSellos -= 8;

   
    const nuevoCupon = {

        codigo: "ALFA10-" + Date.now(),

        descuento: 10

    };


    cupones.push(nuevoCupon);


    mensajeCupon.textContent =
        "¡Canje realizado correctamente! Has obtenido un 10% de descuento.";

    mensajeCupon.className = "mt-3 text-success";


    actualizarSellos();

    actualizarCupones();

});


actualizarCarrito();

actualizarSellos();

actualizarCupones();

console.log("T04: Carrito de compras iniciado correctamente.");

console.log("T05: Sistema de sellos y cupones iniciado correctamente.");

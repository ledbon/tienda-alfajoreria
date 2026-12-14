// Catálogo de productos y sus precios
const productos = {
  clasico: { nombre: "Alfajor clásico", precio: 8 },
  blanco: { nombre: "Alfajor blanco", precio: 9 },
  maicena: { nombre: "Alfajor de maicena", precio: 7 },
  especial: { nombre: "Alfajor especial", precio: 10 }
};

// Datos principales de la tienda
let carrito = [];
let sellos = 0;
let cupones = [];
let descuentoActivo = false;

// Elementos de la página
const listaCarrito = document.getElementById("contenido-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const subtotalCarrito = document.getElementById("subtotal-carrito");
const descuentoCarrito = document.getElementById("descuento-carrito");
const totalCarrito = document.getElementById("total-carrito");

// Agregar un producto al carrito
document.querySelectorAll(".add-button").forEach(function(boton) {
  boton.addEventListener("click", function() {
    const id = boton.dataset.producto;
    const productoEncontrado = carrito.find(function(item) {
      return item.id === id;
    });

    if (productoEncontrado) {
      productoEncontrado.cantidad++;
    } else {
      carrito.push({
        id: id,
        nombre: productos[id].nombre,
        precio: productos[id].precio,
        cantidad: 1
      });
    }

    actualizarCarrito();
  });
});

// Mostrar los productos y calcular los importes
function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let cantidadTotal = 0;
  let subtotal = 0;

  if (carrito.length === 0) {
    listaCarrito.innerHTML = '<p class="empty-cart">Todavía no agregaste alfajores. ¡Elige tus favoritos del menú!</p>';
  }

  carrito.forEach(function(item) {
    const totalProducto = item.precio * item.cantidad;
    cantidadTotal += item.cantidad;
    subtotal += totalProducto;

    const fila = document.createElement("div");
    fila.className = "cart-item";
    fila.innerHTML = `
      <div class="cart-item-name">${item.nombre}<small>Bs ${item.precio} c/u</small></div>
      <div class="quantity-control">
        <button type="button" class="restar" aria-label="Restar">−</button>
        <span>${item.cantidad}</span>
        <button type="button" class="sumar" aria-label="Sumar">+</button>
        <button type="button" class="remove-item" aria-label="Eliminar">×</button>
      </div>
      <strong>Bs ${totalProducto}</strong>
    `;

    fila.querySelector(".restar").addEventListener("click", function() {
      cambiarCantidad(item.id, -1);
    });
    fila.querySelector(".sumar").addEventListener("click", function() {
      cambiarCantidad(item.id, 1);
    });
    fila.querySelector(".remove-item").addEventListener("click", function() {
      eliminarProducto(item.id);
    });

    listaCarrito.appendChild(fila);
  });

  const descuento = descuentoActivo ? subtotal * 0.10 : 0;
  contadorCarrito.textContent = cantidadTotal;
  subtotalCarrito.textContent = "Bs " + subtotal.toFixed(2);
  descuentoCarrito.textContent = "Bs " + descuento.toFixed(2);
  totalCarrito.textContent = "Bs " + (subtotal - descuento).toFixed(2);
}

// Cambiar la cantidad de un producto
function cambiarCantidad(id, cambio) {
  const producto = carrito.find(function(item) {
    return item.id === id;
  });

  if (producto) {
    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
      eliminarProducto(id);
    } else {
      actualizarCarrito();
    }
  }
}

// Eliminar un producto del carrito
function eliminarProducto(id) {
  carrito = carrito.filter(function(item) {
    return item.id !== id;
  });
  actualizarCarrito();
}

// Vaciar el carrito
document.getElementById("vaciar-carrito").addEventListener("click", function() {
  carrito = [];
  actualizarCarrito();
});

// Confirmar pedido y entregar sellos
document.getElementById("formulario-pedido").addEventListener("submit", function(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre-cliente").value.trim();
  const telefono = document.getElementById("telefono-cliente").value.trim();
  const direccion = document.getElementById("direccion-cliente").value.trim();
  const mensaje = document.getElementById("mensaje-pedido");

  if (carrito.length === 0) {
    mensaje.textContent = "Agrega al menos un alfajor antes de confirmar tu pedido.";
    return;
  }

  if (nombre.length < 3 || telefono.length < 7 || direccion.length < 5) {
    mensaje.textContent = "Revisa tus datos. Completa nombre, teléfono y dirección correctamente.";
    return;
  }

  let alfajoresComprados = 0;
  carrito.forEach(function(item) {
    alfajoresComprados += item.cantidad;
  });

  const total = totalCarrito.textContent;
  sellos += alfajoresComprados;
  mensaje.textContent = "¡Gracias, " + nombre + "! Tu pedido por " + total + " fue confirmado. Ganaste " + alfajoresComprados + " sello(s).";

  carrito = [];
  if (descuentoActivo && cupones.length > 0) {
    cupones.shift();
  }
  descuentoActivo = false;
  document.getElementById("formulario-pedido").reset();
  actualizarCarrito();
  actualizarSellos();
  actualizarCupones();
});

// Actualizar la tarjeta de sellos
function actualizarSellos() {
  const sellosMostrados = sellos % 8;
  const totalSellos = document.getElementById("total-sellos");
  const cuadricula = document.getElementById("cuadricula-sellos");
  const mensaje = document.getElementById("mensaje-sellos");

  totalSellos.textContent = sellosMostrados + " / 8";
  cuadricula.innerHTML = "";

  for (let i = 0; i < 8; i++) {
    const sello = document.createElement("span");
    sello.textContent = "✦";
    if (i < sellosMostrados) {
      sello.classList.add("active");
    }
    cuadricula.appendChild(sello);
  }

  if (sellosMostrados === 0 && sellos >= 8) {
    mensaje.textContent = "¡Ya completaste una tarjeta! Puedes canjear tus sellos.";
  } else {
    mensaje.textContent = "Te faltan " + (8 - sellosMostrados) + " sello(s) para completar tu tarjeta.";
  }
}

// Canjear ocho sellos por un cupón
document.getElementById("canjear-cupon").addEventListener("click", function() {
  const mensaje = document.getElementById("mensaje-cupon");

  if (sellos < 8) {
    mensaje.textContent = "Todavía no tienes 8 sellos. ¡Sigue disfrutando nuestros alfajores!";
    return;
  }

  sellos -= 8;
  const codigo = "DULCE10-" + (cupones.length + 1);
  cupones.push(codigo);
  mensaje.textContent = "¡Canje exitoso! Tu cupón " + codigo + " está disponible.";
  actualizarSellos();
  actualizarCupones();
});

// Mostrar los cupones disponibles
function actualizarCupones() {
  const lista = document.getElementById("lista-cupones");
  lista.innerHTML = "";

  if (cupones.length === 0) {
    lista.innerHTML = '<p class="empty-cart">Todavía no tienes cupones. ¡Sigue juntando sellos!</p>';
    return;
  }

  cupones.forEach(function(codigo) {
    const cupon = document.createElement("div");
    cupon.className = "coupon-code";
    cupon.innerHTML = "<span>" + codigo + "</span><small>10% de descuento</small><button type=\"button\" class=\"apply-coupon\">Aplicar</button>";
    cupon.querySelector(".apply-coupon").addEventListener("click", function() {
      if (carrito.length === 0) {
        document.getElementById("mensaje-cupon").textContent = "Agrega productos al carrito antes de aplicar el cupón.";
        return;
      }
      descuentoActivo = true;
      document.getElementById("mensaje-cupon").textContent = "Cupón aplicado. El descuento se verá en tu carrito.";
      actualizarCarrito();
    });
    lista.appendChild(cupon);
  });
}

// Aplicar el cupón disponible al siguiente pedido
// Para esta versión académica, el primer cupón se aplica automáticamente.
function aplicarCuponDisponible() {
  if (cupones.length > 0) {
    cupones.shift();
    descuentoActivo = true;
    actualizarCupones();
    actualizarCarrito();
  }
}

// Contacto: validar y mostrar confirmación
document.getElementById("formulario-contacto").addEventListener("submit", function(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("contacto-nombre").value.trim();
  const email = document.getElementById("contacto-email").value.trim();
  const mensaje = document.getElementById("contacto-mensaje").value.trim();
  const respuesta = document.getElementById("mensaje-contacto");

  if (nombre.length < 3 || !email.includes("@") || mensaje.length < 5) {
    respuesta.textContent = "Por favor, revisa los datos y escribe un mensaje válido.";
    return;
  }

  respuesta.textContent = "¡Gracias, " + nombre + "! Tu mensaje fue registrado en esta demostración.";
  document.getElementById("formulario-contacto").reset();
});

// Inicializar la página
actualizarCarrito();
actualizarSellos();
actualizarCupones();

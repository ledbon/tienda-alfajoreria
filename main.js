
const productos = [
    {
        id: 1,
        nombre: "Alfajor clásico",
        tipo: "clasico"
    },
    {
        id: 2,
        nombre: "Alfajor blanco",
        tipo: "blanco"
    },
    {
        id: 3,
        nombre: "Alfajor de maicena",
        tipo: "maicena"
    },
    {
        id: 4,
        nombre: "Alfajor especial",
        tipo: "especial"
    }
];


let carrito = [];


let sellos = {
    clasico: 0,
    blanco: 0,
    maicena: 0,
    especial: 0
};

let cupones = [];

document.addEventListener("DOMContentLoaded", () => {
    console.log("Tienda de alfajorería cargada correctamente.");
    console.log("Productos disponibles:", productos);
});

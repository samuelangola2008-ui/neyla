/* =========================================================
   CATÁLOGO – 25 productos
   - nombre / descripcion: texto que se muestra
   - tipo: "agua" o "leche" (define el precio automáticamente según config.js)
   - precio: déjalo en null para usar el precio del tipo; o escribe un número
             (ej. 3000) si este sabor tiene un precio especial
   - imagen: ruta de la foto (assets/img/img-N.jpg)
   - disponible: true (Disponible) | false (Agotado) | "consultar"
   ========================================================= */
const PRODUCTOS = [
  {
    id: 1,
    nombre: "patacones",
    descripcion: "carne pollo salsa verde",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-1.jpg",
    disponible: "consultar"
  },
  {
    id: 2,
    nombre: "Sabor 02",
    descripcion: "Descripción del sabor 02",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-2.jpg",
    disponible: "consultar"
  },
  {
    id: 3,
    nombre: "aborrajados de plátano con queso",
    descripcion: "aborrajados de plátano",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-3.jpg",
    disponible: "consultar"
  },
  {
    id: 4,
    nombre: "ensalada de frutas",
    descripcion: "fresas, queso, piña,",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-4.jpg",
    disponible: "consultar"
  },
  {
    id: 5,
    nombre: "Sabor 05",
    descripcion: "Descripción del sabor 05",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-5.jpg",
    disponible: "consultar"
  },
  {
    id: 6,
    nombre: "Sabor 06",
    descripcion: "Descripción del sabor 06",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-6.jpg",
    disponible: "consultar"
  },
  {
    id: 7,
    nombre: "Sabor 07",
    descripcion: "Descripción del sabor 07",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-7.jpg",
    disponible: "consultar"
  },
  {
    id: 8,
    nombre: "Sabor 08",
    descripcion: "Descripción del sabor 08",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-8.jpg",
    disponible: "consultar"
  },
  {
    id: 9,
    nombre: "Sabor 09",
    descripcion: "Descripción del sabor 09",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-9.jpg",
    disponible: "consultar"
  },
  {
    id: 10,
    nombre: "Sabor 10",
    descripcion: "Descripción del sabor 10",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-10.jpg",
    disponible: "consultar"
  },
  {
    id: 11,
    nombre: "Sabor 11",
    descripcion: "Descripción del sabor 11",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-11.jpg",
    disponible: "consultar"
  },
  {
    id: 12,
    nombre: "Sabor 12",
    descripcion: "Descripción del sabor 12",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-12.jpg",
    disponible: "consultar"
  },
  {
    id: 13,
    nombre: "Sabor 13",
    descripcion: "Descripción del sabor 13",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-13.jpg",
    disponible: "consultar"
  },
  {
    id: 14,
    nombre: "Sabor 14",
    descripcion: "Descripción del sabor 14",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-14.jpg",
    disponible: "consultar"
  },
  {
    id: 15,
    nombre: "Sabor 15",
    descripcion: "Descripción del sabor 15",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-15.jpg",
    disponible: "consultar"
  },
  {
    id: 16,
    nombre: "Sabor 16",
    descripcion: "Descripción del sabor 16",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-16.jpg",
    disponible: "consultar"
  },
  {
    id: 17,
    nombre: "Sabor 17",
    descripcion: "Descripción del sabor 17",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-17.jpg",
    disponible: "consultar"
  },
  {
    id: 18,
    nombre: "Sabor 18",
    descripcion: "Descripción del sabor 18",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-18.jpg",
    disponible: "consultar"
  },
  {
    id: 19,
    nombre: "Sabor 19",
    descripcion: "Descripción del sabor 19",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-19.jpg",
    disponible: "consultar"
  },
  {
    id: 20,
    nombre: "Sabor 20",
    descripcion: "Descripción del sabor 20",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-20.jpg",
    disponible: "consultar"
  },
  {
    id: 21,
    nombre: "Sabor 21",
    descripcion: "Descripción del sabor 21",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-21.jpg",
    disponible: "consultar"
  },
  {
    id: 22,
    nombre: "Sabor 22",
    descripcion: "Descripción del sabor 22",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-22.jpg",
    disponible: "consultar"
  },
  {
    id: 23,
    nombre: "Sabor 23",
    descripcion: "Descripción del sabor 23",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-23.jpg",
    disponible: "consultar"
  },
  {
    id: 24,
    nombre: "Sabor 24",
    descripcion: "Descripción del sabor 24",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-24.jpg",
    disponible: "consultar"
  },
  {
    id: 25,
    nombre: "Sabor 25",
    descripcion: "Descripción del sabor 25",
    tipo: "",
    precio: null,
    imagen: "assets/img/img-25.jpg",
    disponible: "consultar"
  }
];
/* =========================================================
   CONFIGURACIÓN GENERAL – edita solo este archivo
   ========================================================= */
const CONFIG = {
  // Número con código de país y SIN +, espacios ni guiones. Ej: "573001234567"
  whatsapp: "573215756161",

  // Nombre que se usa en los mensajes
  nombreDueña: "Neyla",

  // Moneda para mostrar precios
  moneda: "COP",

  // Precio según el tipo de boli. Cambia aquí y se actualizan todos los productos.
  precios: {
    agua: 2500,
    leche: 3500
  },

  // Videos de la sección "Conoce nuestros bolis".
  // Pon aquí la ruta EXACTA de cada archivo (puedes agregar o quitar líneas).
  videos: [
    "assets/videos/video-01.mp4",
    "assets/videos/video-02.mp4",
    "assets/videos/video-03.mp4",
    "assets/videos/video-04.mp4",
    "assets/videos/video-05.mp4"
  ],

  // Redes sociales: deja "" para ocultar una red
  redes: {
    instagram: "",
    facebook: "",
    tiktok: ""
  },

  // Mensajes automáticos de WhatsApp
  mensajes: {
    general: "Hola, buenas tardes. Quisiera saber qué bolis tienes disponibles y cuáles son sus precios.",
    pedido: "Hola, buenas tardes. Quisiera hacer un pedido de bolis.",
    producto: (sabor) => `Hola, Neyla. Estoy interesado(a) en el boli de ${sabor}. ¿Está disponible y cuál es su precio?`
  }
};
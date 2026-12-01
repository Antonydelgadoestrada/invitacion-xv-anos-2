/**
 * CONFIGURACIÓN CENTRAL DE LA INVITACIÓN DE XV AÑOS
 * -------------------------------------------------
 * Modifica cualquier dato aquí y la invitación se actualizará automáticamente.
 */
window.INVITACION_CONFIG = {
  // Título de la pestaña del navegador
  tituloPagina: "Mis Quince Años - Hellen Lucero",

  // MODAL DE BIENVENIDA (SOLO ADULTOS) — Aparece al abrir la invitación
  avisoAdultos: {
    activo: true,
    imagenFondo: "assets/media/regalo-modal-fondo.jpg",
    etiqueta: "Solo Adultos",
    titulo: "Hellen Lucero",
    subtitulo: "Mis XV Años",
    mensaje:
      "Los peques de la casa son lo máximo, pero este será un día largo y pensado para quienes pueden desvelarse. ¡Los esperamos con muchas ganas!",
    textoBoton: "Continuar",
  },

  // SECCIÓN 1: Portada (Océano, perlas y medusa)
  portada: {
    nombreLineas: ["Hellen", "Lucero"],
    subtitulo: "Mis xv Años",
    // Canción de fondo local (recortada exactamente de 00:00 a 01:26 sin diálogos)
    audioSrc: "assets/audio/esto-es-amor.mp3",
    audioInicioSeg: 0,
    audioFinSeg: 86,
    imagenFondo: "assets/media/portada-oceano.jpg",
  },

  // SECCIÓN 2: Mensaje de bienvenida (Acuario azul)
  bienvenida: {
    imagenFondo: "assets/media/bienvenida-acuario.jpg",
    imagenPapel: "assets/media/papel-bienvenida.png",
    lineas: [
      "Mis Quince Años",
      "Empieza una nueva etapa llena de sueños, risas y momentos bonitos.",
      "Me encantaría compartir contigo esta noche tan especial y hacerla inolvidable.",
    ],
  },

  // SECCIÓN 3: Padres (Foto nocturna profesional, sin padrinos)
  familia: {
    imagenFondo: "assets/media/familia-carnaval-noche.jpg",
    introPadres: "Con la bendición de Dios y el amor de mis padres",
    padres: [
      "David Sánchez Crisanto",
      "Hellen I ALBURQUEQUE Fernández",
    ],
    cierre: [
      "tengo el honor de invitarte",
      " a celebrar conmigo este día tan especial",
    ],
  },

  // SECCIÓN 4: Cuenta Regresiva (Maracaná en marco de yeso)
  cuentaRegresiva: {
    imagenFondo: "assets/media/countdown-maracana.jpg",
    tituloLinea1: "Días",
    tituloLinea2: "faltantes",
    // Fecha objetivo en formato ISO con zona horaria (Perú UTC-05:00)
    fechaObjetivoISO: "2026-12-17T00:00:00-05:00",
    // Texto visible en la esquina inferior derecha
    etiquetaFecha: "Fecha:",
    textoFecha: "17 de diciembre 26",
  },

  // SECCIÓN 5: Itinerario (Coliseo Romano azul)
  itinerario: {
    imagenFondo: "assets/media/MAHNKOzoqf4.png",
    titulo: "Itinerario",
    eventos: [
      {
        hora: "5:00",
        topHora: 152,
        descripciones: [
          { texto: "Recepción de invitados", top: 210 },
        ],
      },
      {
        hora: "5:30",
        topHora: 252,
        descripciones: [
          { texto: "Entrada quinceañera", top: 312 },
          { texto: "Protocolo de honor", top: 342 },
          { texto: "Baile con el papá", top: 372 },
        ],
      },
      {
        hora: "6:30",
        topHora: 414,
        descripciones: [
          { texto: "Open bar / Ilimitado", top: 472 },
        ],
      },
      {
        hora: "7:00",
        topHora: 514,
        descripciones: [
          { texto: "Fotos instantáneas", top: 572 },
        ],
      },
      {
        hora: "8:00",
        topHora: 614,
        descripciones: [
          { texto: "Fotos oficiales y videos para redes", top: 672 },
        ],
      },
      {
        hora: "9:00",
        topHora: 726,
        descripciones: [
          { texto: "Inicio / Activaciones JK", top: 784 },
        ],
        destacado: true,
      },
      {
        hora: "12:00",
        topHora: 836,
        descripciones: [
          { texto: "Happy Birthday", top: 894 },
        ],
      },
      {
        hora: "12:30",
        topHora: 940,
        descripciones: [
          { texto: "Activaciones JK", top: 998 },
        ],
        destacado: true,
      },
    ],
    empresasDestacadas: {
      eyebrow: "Con la presencia especial de",
      items: [
        {
          nombre: "JK Producciones",
          logo: "assets/media/logo-jk-white.png",
          clase: "it-brand-logo--jk",
        },
        {
          nombre: "DJ Matt",
          logo: "assets/media/logo-dj-matt-white.png",
          clase: "it-brand-logo--matt",
        },
        {
          nombre: "DJ Blackzy",
          logo: "assets/media/logo-blackzy-white.png",
          clase: "it-brand-logo--wide",
        },
        {
          nombre: "Talentos",
          logo: "assets/media/logo-talentos-white.png",
          clase: "it-brand-logo--wide",
        },
        {
          nombre: "World Music",
          logo: "assets/media/logo-world-music-white.png",
          clase: "it-brand-logo--wm",
        },
      ],
    },
  },

  // SECCIÓN 6: Ubicación (Letrero EX Fabrizzio P&G — San Juan Bosco 675, Sullana)
  ubicacion: {
    imagenFondo: "assets/media/ubicacion-fabrizzio.jpg",
    imagenIconoClic: "assets/media/MAEwp32l0vA.png",
    avisoMapa: "Toca para abrir en Google Maps",
    enlaceMapa:
      "https://www.google.com/maps/place/Fabrizzio+P%26G/@-4.8972495,-80.6963121,18.5z/data=!4m6!3m5!1s0x9035fbaaeca9552d:0xa401602df1222406!8m2!3d-4.8969029!4d-80.6959244!16s%2Fg%2F11rgvd03sb?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    alt: "Ubicación: EX Fabrizzio P&G (San Juan Bosco 675, Sullana)",
  },

  // SECCIÓN 7: Dress Code (Sport Elegante + Colores Reservados + Posdata)
  dressCode: {
    titulo: "Dress Code",
    estilo: "Sport Elegante",
    mujeres: "Mujeres: Sport elegante",
    varones: "Varones: Jean y camisa",
    coloresReservadosTitulo: "Colores reservados (no vestir)",
    coloresReservados: [
      { nombre: "Beige", hex: "#F3DDC6", textura: "assets/media/swatch-beige.jpg" },
      { nombre: "Celeste", hex: "#C6EEF8", textura: "assets/media/swatch-celeste.png" },
    ],
    posdataEtiqueta: "Posdata:",
    posdataTexto:
      "Ven con tu mejor outfit y no olvides traer tu ropa de baño para disfrutar de la piscina.",
    imagenIlustracion: "assets/media/dresscode-sport-elegante.jpg",
    alt: "Dress Code Sport Elegante — Mujeres: sport elegante, Varones: jean y camisa. Colores reservados: Beige y Celeste.",
  },

  // SECCIÓN 8: Confirmar Asistencia (Formulario Nombre + DNI -> WhatsApp)
  confirmacion: {
    imagenFondo: "assets/media/MAHJsuXV7ts.png",
    // Número en formato internacional sin "+" ni espacios (Perú +51)
    numeroWhatsApp: "51962935852",
    mensajePlantilla:
      "¡Hola! Confirmo mi asistencia a los XV Años de Hellen Lucero ✨\n\nNombre: {nombre}\nDNI: {dni}",
    alt: "Confirmar asistencia aquí",
  },

  // SECCIÓN 9: Regalo (Cristo Redentor + Modal elegante con Yape QR y BBVA) + Despedida
  regalo: {
    imagenFondo: "assets/media/regalo-cristo.jpg",
    imagenPapel: "assets/media/papel-regalo.png",
    imagenIconoClic: "assets/media/MAEwp32l0vA.png",
    textoBoton: "Si deseas colaborar con mi regalo, dar clic aquí",
    modal: {
      imagenFondo: "assets/media/regalo-modal-fondo.jpg",
      titulo: "Lluvia de Sobres",
      subtitulo: "Tu presencia es mi mayor alegría, pero si deseas tener un detalle conmigo:",
      imagenQrYape: "assets/media/yape-qr.jpg",
      bancoTitulo: "Cuenta BBVA Soles",
      numeroCuenta: "0011-0274-0200683677",
      cci: "01127400020068367785",
    },
    despedidaTitulo: "¡ tu presencia es importante para nosotros!",
    despedidaSubtitulo: "Te esperamos",
  },

  // SECCIÓN 10: Empresas y colaboradores simbólicos (Producción & Música)
  colaboradores: {
    titulo: "Producción & Música",
    empresas: [
      {
        nombre: "JK Producciones",
        logo: "assets/media/logo-jk-producciones.png",
        clase: "colab-logo--jk",
      },
      {
        nombre: "DJ Matt",
        logo: "assets/media/logo-dj-matt.png",
        clase: "colab-logo--matt",
      },
      {
        nombre: "DJ Blackzy",
        logo: "assets/media/logo-blackzy.png",
        clase: "colab-logo--wide",
      },
      {
        nombre: "Talentos",
        logo: "assets/media/logo-talentos.png",
        clase: "colab-logo--wide",
      },
      {
        nombre: "World Music",
        logo: "assets/media/logo-world-music.png",
        clase: "colab-logo--wm",
      },
    ],
  },
};

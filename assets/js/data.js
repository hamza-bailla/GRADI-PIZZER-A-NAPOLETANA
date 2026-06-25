/* =========================================================
   GRADI Pizzería Napoletana — Menu data & translations
   ========================================================= */

/* ---------- MENU DATA ----------
   Each item has bilingual name/description (en/es).
   Prices in EUR. */
const MENU = {
  pizzas: [
    {
      id: "margherita",
      img: "assets/img/pizza-margherita.png",
      price: 9.5,
      tags: ["veg"],
      name: { en: "Margherita", es: "Margherita" },
      desc: {
        en: "San Marzano tomato, fior di latte mozzarella, fresh basil, extra virgin olive oil.",
        es: "Tomate San Marzano, mozzarella fior di latte, albahaca fresca, aceite de oliva virgen extra.",
      },
    },
    {
      id: "burrata",
      img: "assets/img/pizza-burrata.png",
      price: 13.5,
      tags: ["veg", "signature"],
      name: { en: "Bufala & Burrata", es: "Búfala y Burrata" },
      desc: {
        en: "San Marzano tomato, creamy burrata, buffalo mozzarella, basil and a drizzle of EVOO.",
        es: "Tomate San Marzano, burrata cremosa, mozzarella de búfala, albahaca y un chorrito de AOVE.",
      },
    },
    {
      id: "bianca",
      img: "assets/img/pizza-bianca.png",
      price: 12.5,
      tags: ["veg"],
      name: { en: "Quattro Formaggi (Bianca)", es: "Cuatro Quesos (Bianca)" },
      desc: {
        en: "White base with mozzarella, gorgonzola, parmigiano and provola, finished with basil.",
        es: "Base blanca con mozzarella, gorgonzola, parmesano y provola, terminada con albahaca.",
      },
    },
    {
      id: "capricciosa",
      img: "assets/img/pizza-capricciosa.png",
      price: 13.0,
      tags: ["signature"],
      name: { en: "Capricciosa", es: "Caprichosa" },
      desc: {
        en: "Tomato, mozzarella, cooked ham, mushrooms, artichokes and black olives.",
        es: "Tomate, mozzarella, jamón cocido, champiñones, alcachofas y aceitunas negras.",
      },
    },
    {
      id: "crudo",
      img: "assets/img/pizza-crudo.png",
      price: 14.5,
      tags: ["signature"],
      name: { en: "Prosciutto Crudo San Daniele", es: "Prosciutto Crudo San Daniele" },
      desc: {
        en: "Tomato, fior di latte, San Daniele cured ham, parmigiano flakes and fresh basil.",
        es: "Tomate, fior di latte, jamón curado San Daniele, lascas de parmesano y albahaca fresca.",
      },
    },
    {
      id: "diavola",
      img: "assets/img/pizza-margherita.png",
      price: 11.5,
      tags: ["spicy"],
      name: { en: "Diavola", es: "Diávola" },
      desc: {
        en: "San Marzano tomato, mozzarella, spicy Calabrian salami and a touch of chili oil.",
        es: "Tomate San Marzano, mozzarella, salami picante de Calabria y un toque de aceite de chile.",
      },
    },
  ],

  starters: [
    {
      id: "montanara",
      img: "assets/img/montanara.png",
      price: 7.0,
      tags: ["veg"],
      name: { en: "Montanara (Fried Dough)", es: "Montanara (Masa Frita)" },
      desc: {
        en: "Lightly fried Neapolitan dough topped with tomato, smoked provola and parmigiano.",
        es: "Masa napolitana ligeramente frita con tomate, provola ahumada y parmesano.",
      },
    },
    {
      id: "bruschetta",
      img: "assets/img/montanara.png",
      price: 5.5,
      tags: ["veg"],
      name: { en: "Bruschetta Napoletana", es: "Bruschetta Napolitana" },
      desc: {
        en: "Toasted artisan bread, ripe tomatoes, garlic, basil and Sicilian olive oil.",
        es: "Pan artesano tostado, tomates maduros, ajo, albahaca y aceite de oliva siciliano.",
      },
    },
  ],

  desserts: [
    {
      id: "tiramisu",
      img: "assets/img/dessert-crumble.png",
      price: 5.5,
      tags: [],
      name: { en: "Tiramisù della Casa", es: "Tiramisú de la Casa" },
      desc: {
        en: "Classic mascarpone cream, espresso-soaked savoiardi and a crunchy cocoa crumble.",
        es: "Crema clásica de mascarpone, savoiardi al espresso y crumble crujiente de cacao.",
      },
    },
    {
      id: "choco",
      img: "assets/img/dessert-choco.png",
      price: 6.0,
      tags: ["signature"],
      name: { en: "Chocolate Fondente", es: "Chocolate Fundente" },
      desc: {
        en: "Warm dark chocolate dessert with red berries and a velvety cream drizzle.",
        es: "Postre tibio de chocolate negro con frutos rojos y un hilo de crema aterciopelada.",
      },
    },
  ],

  drinks: [
    { id: "water", icon: "💧", price: 1.8, name: { en: "Still / Sparkling Water", es: "Agua sin / con gas" }, desc: { en: "Natural mineral water, 50cl.", es: "Agua mineral natural, 50cl." } },
    { id: "cola", icon: "🥤", price: 2.5, name: { en: "Coca-Cola / Zero", es: "Coca-Cola / Zero" }, desc: { en: "Chilled can, 33cl.", es: "Lata fría, 33cl." } },
    { id: "estrella", icon: "🍺", price: 3.0, name: { en: "Estrella Galicia (Draft)", es: "Estrella Galicia (Tirada)" }, desc: { en: "Crisp Spanish lager on tap.", es: "Cerveza lager española de barril." } },
    { id: "redwine", icon: "🍷", price: 4.0, name: { en: "House Red Wine", es: "Vino Tinto de la Casa" }, desc: { en: "Glass of Italian red, smooth and dry.", es: "Copa de tinto italiano, suave y seco." } },
    { id: "limoncello", icon: "🍋", price: 3.5, name: { en: "Limoncello", es: "Limoncello" }, desc: { en: "Traditional Amalfi lemon liqueur.", es: "Licor de limón tradicional de Amalfi." } },
    { id: "espresso", icon: "☕", price: 1.5, name: { en: "Espresso Italiano", es: "Espresso Italiano" }, desc: { en: "Authentic intense Italian espresso.", es: "Auténtico espresso italiano intenso." } },
  ],
};

/* ---------- I18N TRANSLATIONS ---------- */
const I18N = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.menu": "Menu",
    "nav.reviews": "Reviews",
    "nav.contact": "Contact",
    "nav.order": "Order Now",

    "hero.tag": "Authentic Neapolitan Pizzeria",
    "hero.title": "Wood-Fired Pizza, Made the Naples Way",
    "hero.subtitle": "Slow-fermented dough, San Marzano tomatoes and a blistering oven. Taste Italy in every bite.",
    "hero.cta": "View the Menu",
    "hero.cta2": "Order Online",

    "about.tag": "Our Story",
    "about.title": "Tradition Baked at 450°C",
    "about.p1": "At GRADI we honour the Neapolitan art of pizza: a 48-hour fermented dough, the finest Italian ingredients and a roaring wood-fired oven that gives every pizza its signature leopard-spotted crust.",
    "about.p2": "From our open kitchen to our cosy dining room and sunny terrace, every detail is crafted so you feel at home — buon appetito!",
    "about.stat1": "Years of passion",
    "about.stat2": "Pizzas served",
    "about.stat3": "Hours of fermentation",

    "menu.tag": "Our Menu",
    "menu.title": "Crafted with Love",
    "menu.cat.pizzas": "Pizzas",
    "menu.cat.starters": "Starters",
    "menu.cat.desserts": "Desserts",
    "menu.cat.drinks": "Drinks",
    "menu.add": "Add",
    "menu.added": "Added ✓",

    "tag.veg": "Vegetarian",
    "tag.spicy": "Spicy",
    "tag.signature": "Signature",

    "cart.title": "Your Order",
    "cart.empty": "Your cart is empty. Add something delicious!",
    "cart.subtotal": "Subtotal",
    "cart.checkout": "Checkout",
    "cart.clear": "Clear cart",
    "cart.each": "each",
    "cart.success": "🎉 Thank you! Your order has been placed. We'll have it ready shortly.",

    "reviews.tag": "Customer Reviews",
    "reviews.title": "What Our Guests Say",
    "reviews.form.title": "Leave a Review",
    "reviews.form.name": "Your name",
    "reviews.form.rating": "Your rating",
    "reviews.form.message": "Share your experience...",
    "reviews.form.submit": "Submit Review",
    "reviews.form.error": "Please add your name, a rating and a comment.",
    "reviews.form.thanks": "Thank you for your review! 🍕",
    "reviews.empty": "Be the first to leave a review!",

    "contact.tag": "Find Us",
    "contact.title": "Visit GRADI",
    "contact.address.label": "Address",
    "contact.hours.label": "Opening Hours",
    "contact.hours.week": "Mon – Fri: 12:30 – 16:00 · 19:30 – 23:30",
    "contact.hours.weekend": "Sat – Sun: 13:00 – 00:00",
    "contact.phone.label": "Phone",

    "footer.rights": "All rights reserved.",
    "footer.made": "Authentic Neapolitan pizza, baked fresh daily.",
    "footer.explore": "Explore",
    "footer.legal": "Legal",
    "footer.terms": "Terms of Service",
    "footer.privacy": "Privacy Policy",
    "footer.cookies": "Cookie Policy",
    "footer.location": "Location",
    "footer.directions": "Get Directions",
  },

  es: {
    "nav.home": "Inicio",
    "nav.about": "Nosotros",
    "nav.menu": "Menú",
    "nav.reviews": "Reseñas",
    "nav.contact": "Contacto",
    "nav.order": "Pedir Ahora",

    "hero.tag": "Auténtica Pizzería Napolitana",
    "hero.title": "Pizza al Horno de Leña, al Estilo de Nápoles",
    "hero.subtitle": "Masa de fermentación lenta, tomates San Marzano y un horno ardiente. Saborea Italia en cada bocado.",
    "hero.cta": "Ver el Menú",
    "hero.cta2": "Pedir Online",

    "about.tag": "Nuestra Historia",
    "about.title": "Tradición Horneada a 450°C",
    "about.p1": "En GRADI honramos el arte napolitano de la pizza: una masa fermentada 48 horas, los mejores ingredientes italianos y un horno de leña que da a cada pizza su característico borde con manchas de leopardo.",
    "about.p2": "Desde nuestra cocina abierta hasta nuestro acogedor comedor y la terraza soleada, cada detalle está cuidado para que te sientas como en casa — ¡buon appetito!",
    "about.stat1": "Años de pasión",
    "about.stat2": "Pizzas servidas",
    "about.stat3": "Horas de fermentación",

    "menu.tag": "Nuestro Menú",
    "menu.title": "Hecho con Amor",
    "menu.cat.pizzas": "Pizzas",
    "menu.cat.starters": "Entrantes",
    "menu.cat.desserts": "Postres",
    "menu.cat.drinks": "Bebidas",
    "menu.add": "Añadir",
    "menu.added": "Añadido ✓",

    "tag.veg": "Vegetariana",
    "tag.spicy": "Picante",
    "tag.signature": "Especialidad",

    "cart.title": "Tu Pedido",
    "cart.empty": "Tu carrito está vacío. ¡Añade algo delicioso!",
    "cart.subtotal": "Subtotal",
    "cart.checkout": "Finalizar Pedido",
    "cart.clear": "Vaciar carrito",
    "cart.each": "c/u",
    "cart.success": "🎉 ¡Gracias! Tu pedido ha sido realizado. Lo tendremos listo en breve.",

    "reviews.tag": "Reseñas de Clientes",
    "reviews.title": "Lo Que Dicen Nuestros Clientes",
    "reviews.form.title": "Deja una Reseña",
    "reviews.form.name": "Tu nombre",
    "reviews.form.rating": "Tu valoración",
    "reviews.form.message": "Comparte tu experiencia...",
    "reviews.form.submit": "Enviar Reseña",
    "reviews.form.error": "Por favor añade tu nombre, una valoración y un comentario.",
    "reviews.form.thanks": "¡Gracias por tu reseña! 🍕",
    "reviews.empty": "¡Sé el primero en dejar una reseña!",

    "contact.tag": "Encuéntranos",
    "contact.title": "Visita GRADI",
    "contact.address.label": "Dirección",
    "contact.hours.label": "Horario",
    "contact.hours.week": "Lun – Vie: 12:30 – 16:00 · 19:30 – 23:30",
    "contact.hours.weekend": "Sáb – Dom: 13:00 – 00:00",
    "contact.phone.label": "Teléfono",

    "footer.rights": "Todos los derechos reservados.",
    "footer.made": "Auténtica pizza napolitana, horneada fresca cada día.",
    "footer.explore": "Explorar",
    "footer.legal": "Legal",
    "footer.terms": "Términos del Servicio",
    "footer.privacy": "Política de Privacidad",
    "footer.cookies": "Política de Cookies",
    "footer.location": "Ubicación",
    "footer.directions": "Cómo Llegar",
  },
};

/* Seed reviews shown on first visit (bilingual-neutral, names only) */
const SEED_REVIEWS = [
  { name: "Lucía M.", rating: 5, text: { en: "The best Neapolitan pizza outside of Naples. The burrata pizza is heaven!", es: "La mejor pizza napolitana fuera de Nápoles. ¡La pizza de burrata es un cielo!" } },
  { name: "Marco T.", rating: 5, text: { en: "Authentic dough, friendly staff and a lovely terrace. Highly recommended.", es: "Masa auténtica, personal amable y una terraza preciosa. Muy recomendable." } },
  { name: "Sara P.", rating: 4, text: { en: "Delicious pizzas and great limoncello. Will definitely come back.", es: "Pizzas deliciosas y un limoncello genial. Volveré sin duda." } },
];

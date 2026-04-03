/* ============================================================
   Bagels & Sushi — Brand Constants
   Chilpancingo de los Bravo, Guerrero, Mexico
   ============================================================ */

export const RESTAURANT = {
  name: "Bagels & Sushi",
  tagline: "Donde Oriente encuentra Occidente, un roll a la vez",
  shortDescription:
    "Un destino de fusion audaz en el corazon de Chilpancingo, donde la precision japonesa se encuentra con el alma latina en cada platillo.",
  phone: "+52 747 100 5466",
  phoneDisplay: "+52 747 100 5466",
  whatsapp: "527471005466",
  email: "BagelsnSushi@hotmail.com",
  address: {
    street: "Lic. Rene Juarez Cisneros 38a",
    colony: "Col. Universal",
    city: "Chilpancingo de los Bravo",
    state: "Guerrero",
    zip: "39010",
    country: "Mexico",
  },
  addressDisplay:
    "Lic. Rene Juarez Cisneros 38a, Col. Universal, Chilpancingo, Guerrero 39010",
  coordinates: {
    lat: 17.5419,
    lng: -99.5008,
  },
  googleMapsUrl:
    "https://www.google.com/maps/place/Bagels+%26+Sushi/@17.5419,-99.5008,17z",
  social: {
    facebook: "https://www.facebook.com/bagelsnsushi",
    instagram: "", // Agregar URL cuando esté disponible
    ubereats:
      "https://www.ubereats.com/mx-en/store/bagels-&-sushi-chilpancingo/EIUYxb2UWPGJ2i2BAMtH2w",
  },
  rating: 4.4,
  reviewCount: 3141,
} as const;

export const HOURS = {
  label: "Abierto todos los dias",
  schedule: "11:00 AM — 10:00 PM",
  days: "Lunes a Domingo",
} as const;

export const NAV_LINKS = [
  { label: "Experiencia", href: "#experience" },
  { label: "Menu", href: "#menu" },
  { label: "Galeria", href: "#gallery" },
  { label: "Visitanos", href: "#visit" },
  { label: "Contacto", href: "#contact" },
] as const;

export const CONCEPT = {
  headline: "Dos culturas. Una mesa.",
  narrative:
    "Bagels & Sushi nacio de una idea simple y audaz: que los mejores platillos del mundo pertenecen juntos. La tecnica japonesa — disciplinada, precisa, reverente — se encuentra con la calidez y generosidad de la hospitalidad latina en una cocina que se niega a elegir entre Oriente y Occidente.",
  extendedNarrative:
    "Cada platillo de nuestro menu cuenta una historia de encuentro cultural. Desde sushi enrollado a mano con aguacate fresco hasta bagels artesanales rellenos de sabores de diez paises distintos, creemos que las cosas mas emocionantes ocurren en la interseccion de las tradiciones.",
  pillars: [
    {
      title: "Sabores del mundo",
      description:
        "Diez bagels de tematica internacional. Rolls de sushi nombrados en honor a artistas. Ramen que calienta el alma. Cada plato es un sello en el pasaporte.",
      icon: "globe",
    },
    {
      title: "Hecho con dedicacion",
      description:
        "Pescado fresco, masa estirada a mano, salsas de la casa. Nos obsesionamos con los ingredientes para que cada bocado entregue todo su potencial.",
      icon: "flame",
    },
    {
      title: "Hospitalidad genuina",
      description:
        "En el corazon de Chilpancingo, hemos creado un espacio donde las familias se reunen, los amigos celebran y los desconocidos se convierten en clientes habituales.",
      icon: "heart",
    },
  ],
} as const;

export const STATS = [
  { value: "50+", label: "Platillos en el menu" },
  { value: "10", label: "Bagels del mundo" },
  { value: "4.4", label: "Calificacion Google" },
  { value: "3,141", label: "Resenas y contando" },
] as const;

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  imageAlt: string;
}

export const MENU_HIGHLIGHTS: MenuItem[] = [
  {
    name: "Sake Dragon Roll",
    description:
      "Camaron tempura coronado con salmon sedoso y banado en nuestra salsa de anguila. Un icono de la casa.",
    price: "MX$225",
    category: "Sushi Especial",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
    imageAlt:
      "Dragon roll elegantemente presentado con salmon fresco sobre camaron tempura",
  },
  {
    name: "Bagel Japones",
    description:
      "Nuestro bagel de fusion distintivo — tostado a la perfeccion, relleno con proteina glaseada en teriyaki, jengibre encurtido y crema de wasabi.",
    price: "MX$210",
    category: "Bagels Artesanales",
    image:
      "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=800&q=80",
    imageAlt:
      "Bagel artesanal con relleno de inspiracion japonesa en plato de ceramica",
  },
  {
    name: "Naruto Ramen",
    description:
      "Caldo de la casa, fideos udon, lomo de cerdo braseado a fuego lento, huevo suave y un toque de nori. Profundamente reconfortante.",
    price: "MX$205",
    category: "Sopas y Ramen",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
    imageAlt:
      "Tazon humeante de ramen con cerdo, huevo suave y toppings frescos",
  },
  {
    name: "Vincent Van Roll",
    description:
      "Frito en tempura hasta dorar a la perfeccion, relleno de camaron y queso crema — una obra maestra en honor a un maestro.",
    price: "MX$210",
    category: "Rolls Fritos",
    image:
      "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80",
    imageAlt:
      "Roll de sushi frito dorado con cobertura crujiente de tempura y presentacion artistica",
  },
];

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80",
    alt: "Platon de sushi con variedad de nigiri y rolls maki",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80",
    alt: "Roll de sushi frito dorado con cobertura crujiente de tempura",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=80",
    alt: "Bagels frescos acomodados sobre una tabla de madera",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=800&q=80",
    alt: "Chef preparando sushi con precision en el corte",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
    alt: "Tazon de ramen humeante con caldo profundo",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
    alt: "Tazon de ramen con caldo profundo y toppings frescos",
    span: "col-span-2 row-span-1",
  },
] as const;

export const TESTIMONIALS = [
  {
    text: "El mejor sushi de Chilpancingo, sin duda. Los dragon rolls son una experiencia que no se puede describir, hay que vivirla.",
    author: "Maria G.",
    source: "Google Reviews",
    rating: 5,
  },
  {
    text: "Increible fusion. El Bagel Japones me cambio la vida. El servicio es atento y el ambiente es perfecto para una cena especial.",
    author: "Carlos R.",
    source: "Uber Eats",
    rating: 5,
  },
  {
    text: "La creatividad del menu es unica. Los nombres de los platillos ya son toda una experiencia. Volvere por el ramen.",
    author: "Ana L.",
    source: "Google Reviews",
    rating: 5,
  },
] as const;

export const FULL_MENU_CATEGORIES = [
  "Entradas",
  "Bagels Artesanales",
  "Rolls de Sushi Frescos",
  "Rolls de Sushi Fritos",
  "Rolls Especiales",
  "Ramen y Sopas",
  "Pastas Italianas",
  "Pizza",
  "Arroz y Teppanyaki",
  "Ensaladas",
  "Postres",
  "Bebidas",
] as const;

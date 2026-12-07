/**
 * ========================================
 * Datos de Comercios del Mercado Central
 * ========================================
 */

const CATEGORIAS = [
    {
        id: "abarrotes",
        nombre: "Tiendas de Abarrotes",
        cantidad: 6,
        icono: "fas fa-shopping-basket",
        color: "#2d6a4f",
        imagen: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600",
        descripcion: "Productos de la canasta básica, despensa y artículos del hogar."
    },
    {
        id: "pollerias",
        nombre: "Pollerías",
        cantidad: 3,
        icono: "fas fa-drumstick-bite",
        color: "#e76f51",
        imagen: "https://images.unsplash.com/photo-1598103442097-8b09358161bb?w=600",
        descripcion: "Pollo fresco, rostizado y preparados del día."
    },
    {
        id: "carnicerias",
        nombre: "Carnicerías",
        cantidad: 5,
        icono: "fas fa-bacon",
        color: "#c1121f",
        imagen: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600",
        descripcion: "Carnes de res, cerdo y cordero de primera calidad."
    },
    {
        id: "antojitos",
        nombre: "Antojitos",
        cantidad: 3,
        icono: "fas fa-utensils",
        color: "#f4a261",
        imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600",
        descripcion: "Comida típica mexicana: tacos, quesadillas, gorditas y más."
    },
    {
        id: "tortillerias",
        nombre: "Tortillerías",
        cantidad: 2,
        icono: "fas fa-circle",
        color: "#e9c46a",
        imagen: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
        descripcion: "Tortillas de maíz y harina hechas al momento."
    },
    {
        id: "ropa",
        nombre: "Locales de Ropa",
        cantidad: 3,
        icono: "fas fa-tshirt",
        color: "#457b9d",
        imagen: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
        descripcion: "Ropa para dama, caballero y niños a precios accesibles."
    },
    {
        id: "fruterias",
        nombre: "Fruterías",
        cantidad: 5,
        icono: "fas fa-apple-alt",
        color: "#52b788",
        imagen: "https://images.unsplash.com/photo-1619566636858-adf3ef4644b9?w=600",
        descripcion: "Frutas y verduras frescas de temporada."
    },
    {
        id: "farmacias",
        nombre: "Farmacias",
        cantidad: 3,
        icono: "fas fa-pills",
        color: "#1d3557",
        imagen: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",
        descripcion: "Medicamentos, vitaminas y productos de higiene personal."
    },
    {
        id: "dulcerias",
        nombre: "Dulcerías",
        cantidad: 3,
        icono: "fas fa-candy-cane",
        color: "#e63946",
        imagen: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=600",
        descripcion: "Dulces, chocolates, botanas y golosinas."
    },
    {
        id: "zapateria",
        nombre: "Zapatería",
        cantidad: 1,
        icono: "fas fa-shoe-prints",
        color: "#6d597a",
        imagen: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
        descripcion: "Calzado para toda la familia."
    },
    {
        id: "joyeria",
        nombre: "Joyería",
        cantidad: 1,
        icono: "fas fa-gem",
        color: "#b5179e",
        imagen: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        descripcion: "Joyas de plata, oro laminado y bisutería."
    },
    {
        id: "jugueterias",
        nombre: "Jugueterías",
        cantidad: 2,
        icono: "fas fa-gamepad",
        color: "#ff9f1c",
        imagen: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600",
        descripcion: "Juguetes, peluches y artículos para niños."
    },
    {
        id: "regalos",
        nombre: "Tienda de Regalos",
        cantidad: 1,
        icono: "fas fa-gift",
        color: "#9b5de5",
        imagen: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600",
        descripcion: "Regalos, decoración y artículos para ocasiones especiales."
    },
    {
        id: "jarcerias",
        nombre: "Jarcerías",
        cantidad: 2,
        icono: "fas fa-broom",
        color: "#6a994e",
        imagen: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600",
        descripcion: "Artículos de limpieza, escobas, trapeadores y utensilios."
    },
    {
        id: "estetica",
        nombre: "Estética",
        cantidad: 1,
        icono: "fas fa-cut",
        color: "#f72585",
        imagen: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600",
        descripcion: "Corte de cabello, peinados, uñas y tratamientos de belleza."
    },
    {
        id: "telas",
        nombre: "Venta de Telas",
        cantidad: 1,
        icono: "fas fa-scroll",
        color: "#4cc9f0",
        imagen: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600",
        descripcion: "Telas de todo tipo, listones y accesorios de costura."
    },
    {
        id: "veterinarias",
        nombre: "Veterinarias",
        cantidad: 2,
        icono: "fas fa-paw",
        color: "#0077b6",
        imagen: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600",
        descripcion: "Atención veterinaria, alimentos y accesorios para mascotas."
    },
    {
        id: "relojes",
        nombre: "Taller de Relojes",
        cantidad: 1,
        icono: "fas fa-clock",
        color: "#495057",
        imagen: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
        descripcion: "Venta y reparación de relojes de pulsera y de pared."
    },
    {
        id: "electronica",
        nombre: "Electrónica",
        cantidad: 1,
        icono: "fas fa-mobile-alt",
        color: "#023e8a",
        imagen: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
        descripcion: "Celulares, accesorios, audífonos y artículos electrónicos."
    },
    {
        id: "banos",
        nombre: "Baños",
        cantidad: 1,
        icono: "fas fa-toilet",
        color: "#48cae4",
        imagen: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600",
        descripcion: "Servicios sanitarios públicos del mercado."
    }
];

const LOCALES = [
    // ABARROTES
    {
        id: 1,
        nombre: "Abarrotes Don Pepe",
        categoria: "abarrotes",
        local: "Local 12",
        telefono: "55 2345 6789",
        imagen: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=500",
        productos: [
            { nombre: "Aceite vegetal 1L", precio: 42.00, imagen: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200" },
            { nombre: "Arroz 1kg", precio: 28.00, imagen: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200" },
            { nombre: "Frijol negro 1kg", precio: 35.00, imagen: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=200" },
            { nombre: "Azúcar 1kg", precio: 26.00, imagen: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200" }
        ]
    },
    {
        id: 2,
        nombre: "El Ahorro Familiar",
        categoria: "abarrotes",
        local: "Local 28",
        telefono: "55 3456 7890",
        imagen: "https://images.unsplash.com/photo-1578916175871-2d3a3b0c0e0a?w=500",
        productos: [
            { nombre: "Leche 1L", precio: 24.00, imagen: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200" },
            { nombre: "Huevo 30 pzas", precio: 68.00, imagen: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200" },
            { nombre: "Jabón en polvo 1kg", precio: 45.00, imagen: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=200" }
        ]
    },
    // POLLERÍAS
    {
        id: 3,
        nombre: "Pollos El Dorado",
        categoria: "pollerias",
        local: "Local 5",
        telefono: "55 4567 8901",
        imagen: "https://images.unsplash.com/photo-1598103442097-8b09358161bb?w=500",
        productos: [
            { nombre: "Pollo entero fresco", precio: 85.00, imagen: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=200" },
            { nombre: "Pollo rostizado", precio: 110.00, imagen: "https://images.unsplash.com/photo-1598103442097-8b09358161bb?w=200" },
            { nombre: "Pechuga de pollo 1kg", precio: 95.00, imagen: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200" },
            { nombre: "Alitas BBQ (12 pzas)", precio: 75.00, imagen: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=200" }
        ]
    },
    {
        id: 4,
        nombre: "La Gallina Feliz",
        categoria: "pollerias",
        local: "Local 41",
        telefono: "55 5678 9012",
        imagen: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500",
        productos: [
            { nombre: "Pollo a la plancha", precio: 90.00, imagen: "https://images.unsplash.com/photo-1598103442097-8b09358161bb?w=200" },
            { nombre: "Menudencias 1kg", precio: 35.00, imagen: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200" }
        ]
    },
    // CARNICERÍAS
    {
        id: 5,
        nombre: "Carnicería Los Tres Hermanos",
        categoria: "carnicerias",
        local: "Local 8",
        telefono: "55 6789 0123",
        imagen: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500",
        productos: [
            { nombre: "Bistec de res 1kg", precio: 185.00, imagen: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=200" },
            { nombre: "Carne molida 1kg", precio: 145.00, imagen: "https://images.unsplash.com/photo-1602470520998-f1a3b80af0ee?w=200" },
            { nombre: "Costilla de cerdo 1kg", precio: 120.00, imagen: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=200" },
            { nombre: "Chuleta de cerdo 1kg", precio: 110.00, imagen: "https://images.unsplash.com/photo-1432139555100-7d8ab7c73ac1?w=200" }
        ]
    },
    {
        id: 6,
        nombre: "Carnes Selectas del Centro",
        categoria: "carnicerias",
        local: "Local 22",
        telefono: "55 7890 1234",
        imagen: "https://images.unsplash.com/photo-1602470520998-f1a3b80af0ee?w=500",
        productos: [
            { nombre: "Arrachera 1kg", precio: 280.00, imagen: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=200" },
            { nombre: "Chorizo casero 500g", precio: 65.00, imagen: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=200" }
        ]
    },
    // ANTOJITOS
    {
        id: 7,
        nombre: "Antojitos Doña Lupita",
        categoria: "antojitos",
        local: "Local 15",
        telefono: "55 8901 2345",
        imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500",
        productos: [
            { nombre: "Tacos al pastor (orden)", precio: 55.00, imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200" },
            { nombre: "Quesadillas de flor", precio: 30.00, imagen: "https://images.unsplash.com/photo-1618040996337-56970b7a8c5a?w=200" },
            { nombre: "Gorditas de chicharrón", precio: 25.00, imagen: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200" },
            { nombre: "Sopes (3 pzas)", precio: 40.00, imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200" }
        ]
    },
    {
        id: 8,
        nombre: "Taquería El Compadre",
        categoria: "antojitos",
        local: "Local 33",
        telefono: "55 9012 3456",
        imagen: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500",
        productos: [
            { nombre: "Tacos de suadero", precio: 18.00, imagen: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=200" },
            { nombre: "Tacos de carnitas", precio: 20.00, imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200" },
            { nombre: "Gringas", precio: 45.00, imagen: "https://images.unsplash.com/photo-1618040996337-56970b7a8c5a?w=200" }
        ]
    },
    // TORTILLERÍAS
    {
        id: 9,
        nombre: "Tortillería La Mexicana",
        categoria: "tortillerias",
        local: "Local 3",
        telefono: "55 0123 4567",
        imagen: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500",
        productos: [
            { nombre: "Tortillas de maíz 1kg", precio: 22.00, imagen: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200" },
            { nombre: "Tortillas de harina (paquete)", precio: 28.00, imagen: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=200" },
            { nombre: "Totopos 500g", precio: 35.00, imagen: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=200" }
        ]
    },
    // ROPA
    {
        id: 10,
        nombre: "Moda Express",
        categoria: "ropa",
        local: "Local 45",
        telefono: "55 1234 5670",
        imagen: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500",
        productos: [
            { nombre: "Camisa de hombre", precio: 180.00, imagen: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200" },
            { nombre: "Blusa de dama", precio: 150.00, imagen: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=200" },
            { nombre: "Pantalón de mezclilla", precio: 320.00, imagen: "https://images.unsplash.com/photo-1542272454315-7f6b6b0a0a0a?w=200" },
            { nombre: "Vestido casual", precio: 280.00, imagen: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200" }
        ]
    },
    // FRUTERÍAS
    {
        id: 11,
        nombre: "Frutas y Verduras El Campo",
        categoria: "fruterias",
        local: "Local 7",
        telefono: "55 2345 6780",
        imagen: "https://images.unsplash.com/photo-1619566636858-adf3ef4644b9?w=500",
        productos: [
            { nombre: "Manzana 1kg", precio: 45.00, imagen: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200" },
            { nombre: "Plátano 1kg", precio: 22.00, imagen: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200" },
            { nombre: "Tomate 1kg", precio: 28.00, imagen: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200" },
            { nombre: "Aguacate 1kg", precio: 65.00, imagen: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=200" },
            { nombre: "Naranja 1kg", precio: 20.00, imagen: "https://images.unsplash.com/photo-1547514701-4278210170ad?w=200" }
        ]
    },
    {
        id: 12,
        nombre: "Verduras Frescas del Sur",
        categoria: "fruterias",
        local: "Local 19",
        telefono: "55 3456 7891",
        imagen: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500",
        productos: [
            { nombre: "Lechuga", precio: 15.00, imagen: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=200" },
            { nombre: "Zanahoria 1kg", precio: 18.00, imagen: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=200" },
            { nombre: "Cebolla 1kg", precio: 25.00, imagen: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=200" }
        ]
    },
    // FARMACIAS
    {
        id: 13,
        nombre: "Farmacia San José",
        categoria: "farmacias",
        local: "Local 50",
        telefono: "55 4567 8902",
        imagen: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500",
        productos: [
            { nombre: "Paracetamol 500mg", precio: 35.00, imagen: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200" },
            { nombre: "Vitamina C 1000mg", precio: 85.00, imagen: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=200" },
            { nombre: "Alcohol 70% 250ml", precio: 28.00, imagen: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200" },
            { nombre: "Cubrebocas (paquete 10)", precio: 40.00, imagen: "https://images.unsplash.com/photo-1584634731339-252c17544ad4?w=200" }
        ]
    },
    // DULCERÍAS
    {
        id: 14,
        nombre: "Dulces y Más",
        categoria: "dulcerias",
        local: "Local 25",
        telefono: "55 5678 9013",
        imagen: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=500",
        productos: [
            { nombre: "Chocolate de mesa", precio: 45.00, imagen: "https://images.unsplash.com/photo-1606312619070-d48b7fecb671?w=200" },
            { nombre: "Gomitas surtidas 200g", precio: 30.00, imagen: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=200" },
            { nombre: "Paletas de caramelo (10)", precio: 25.00, imagen: "https://images.unsplash.com/photo-1499195333224-3ce974eecb47?w=200" },
            { nombre: "Chicles (paquete)", precio: 15.00, imagen: "https://images.unsplash.com/photo-1575224300306-1b8da36134ec?w=200" }
        ]
    },
    // ZAPATERÍA
    {
        id: 15,
        nombre: "Zapatería El Paso",
        categoria: "zapateria",
        local: "Local 38",
        telefono: "55 6789 0124",
        imagen: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        productos: [
            { nombre: "Tenis deportivos", precio: 450.00, imagen: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200" },
            { nombre: "Zapatos de vestir", precio: 580.00, imagen: "https://images.unsplash.com/photo-1614252234971-6c8b8a0c0e0a?w=200" },
            { nombre: "Sandalias de dama", precio: 220.00, imagen: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=200" },
            { nombre: "Botas de trabajo", precio: 650.00, imagen: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=200" }
        ]
    },
    // JOYERÍA
    {
        id: 16,
        nombre: "Joyería Brillante",
        categoria: "joyeria",
        local: "Local 52",
        telefono: "55 7890 1235",
        imagen: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
        productos: [
            { nombre: "Anillo de plata", precio: 350.00, imagen: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=200" },
            { nombre: "Collar laminado", precio: 280.00, imagen: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=200" },
            { nombre: "Aretes de perla", precio: 180.00, imagen: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200" },
            { nombre: "Pulsera de oro laminado", precio: 420.00, imagen: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200" }
        ]
    },
    // JUGUETERÍAS
    {
        id: 17,
        nombre: "Juguetes Felices",
        categoria: "jugueterias",
        local: "Local 30",
        telefono: "55 8901 2346",
        imagen: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500",
        productos: [
            { nombre: "Muñeca articulada", precio: 250.00, imagen: "https://images.unsplash.com/photo-1558877385-1c3e0a0c0e0a?w=200" },
            { nombre: "Carrito de control remoto", precio: 380.00, imagen: "https://images.unsplash.com/photo-1558877385-1c3e0a0c0e0a?w=200" },
            { nombre: "Peluche grande", precio: 180.00, imagen: "https://images.unsplash.com/photo-1558877385-1c3e0a0c0e0a?w=200" },
            { nombre: "Rompecabezas 500 pzas", precio: 120.00, imagen: "https://images.unsplash.com/photo-1558877385-1c3e0a0c0e0a?w=200" }
        ]
    },
    // REGALOS
    {
        id: 18,
        nombre: "Regalos y Detalles",
        categoria: "regalos",
        local: "Local 48",
        telefono: "55 9012 3457",
        imagen: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=500",
        productos: [
            { nombre: "Caja de regalo mediana", precio: 85.00, imagen: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200" },
            { nombre: "Florero decorativo", precio: 150.00, imagen: "https://images.unsplash.com/photo-1578500494198-944f1be6b7c1?w=200" },
            { nombre: "Portarretratos", precio: 95.00, imagen: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=200" }
        ]
    },
    // JARCERÍAS
    {
        id: 19,
        nombre: "Jarcería El Aseo",
        categoria: "jarcerias",
        local: "Local 11",
        telefono: "55 0123 4568",
        imagen: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500",
        productos: [
            { nombre: "Escoba de plástico", precio: 55.00, imagen: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=200" },
            { nombre: "Trapeador con balde", precio: 120.00, imagen: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=200" },
            { nombre: "Cubeta 20L", precio: 45.00, imagen: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=200" },
            { nombre: "Juego de trapeadores", precio: 90.00, imagen: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=200" }
        ]
    },
    // ESTÉTICA
    {
        id: 20,
        nombre: "Estética Bella",
        categoria: "estetica",
        local: "Local 55",
        telefono: "55 1234 5671",
        imagen: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500",
        productos: [
            { nombre: "Corte de cabello dama", precio: 150.00, imagen: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=200" },
            { nombre: "Corte de cabello caballero", precio: 100.00, imagen: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=200" },
            { nombre: "Manicure completo", precio: 120.00, imagen: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200" },
            { nombre: "Tinte de cabello", precio: 280.00, imagen: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=200" }
        ]
    },
    // TELAS
    {
        id: 21,
        nombre: "Telas y Más",
        categoria: "telas",
        local: "Local 60",
        telefono: "55 2345 6781",
        imagen: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=500",
        productos: [
            { nombre: "Tela de algodón (metro)", precio: 85.00, imagen: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=200" },
            { nombre: "Tela de mezclilla (metro)", precio: 120.00, imagen: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=200" },
            { nombre: "Listón satinado (rollo)", precio: 35.00, imagen: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=200" },
            { nombre: "Hilo de coser (paquete)", precio: 25.00, imagen: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=200" }
        ]
    },
    // VETERINARIAS
    {
        id: 22,
        nombre: "Veterinaria Amigos Peludos",
        categoria: "veterinarias",
        local: "Local 42",
        telefono: "55 3456 7892",
        imagen: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500",
        productos: [
            { nombre: "Consulta general", precio: 250.00, imagen: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200" },
            { nombre: "Croquetas perro 5kg", precio: 320.00, imagen: "https://images.unsplash.com/photo-1589924691995-400dc9e0c0e0?w=200" },
            { nombre: "Croquetas gato 3kg", precio: 280.00, imagen: "https://images.unsplash.com/photo-1589924691995-400dc9e0c0e0?w=200" },
            { nombre: "Collar antipulgas", precio: 150.00, imagen: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200" }
        ]
    },
    // TALLER DE RELOJES
    {
        id: 23,
        nombre: "Relojería El Tiempo",
        categoria: "relojes",
        local: "Local 58",
        telefono: "55 4567 8903",
        imagen: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
        productos: [
            { nombre: "Reloj de pulsera analógico", precio: 350.00, imagen: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=200" },
            { nombre: "Reloj digital", precio: 280.00, imagen: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200" },
            { nombre: "Cambio de pila", precio: 50.00, imagen: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=200" },
            { nombre: "Reparación de mecanismo", precio: 200.00, imagen: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=200" }
        ]
    },
    // ELECTRÓNICA
    {
        id: 24,
        nombre: "Electrónica Digital",
        categoria: "electronica",
        local: "Local 35",
        telefono: "55 5678 9014",
        imagen: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
        productos: [
            { nombre: "Audífonos Bluetooth", precio: 280.00, imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200" },
            { nombre: "Cargador USB-C", precio: 120.00, imagen: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=200" },
            { nombre: "Funda para celular", precio: 80.00, imagen: "https://images.unsplash.com/photo-1601784551446-20c9e35cdb1c?w=200" },
            { nombre: "Power bank 10000mAh", precio: 350.00, imagen: "https://images.unsplash.com/photo-1609091839311-b5b6e6ef2baf?w=200" }
        ]
    },
    // BAÑOS
    {
        id: 25,
        nombre: "Servicios Sanitarios",
        categoria: "banos",
        local: "Área central",
        telefono: "—",
        imagen: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500",
        productos: [
            { nombre: "Uso de baño", precio: 5.00, imagen: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=200" },
            { nombre: "Cambio de pañal", precio: 10.00, imagen: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=200" }
        ]
    }
];
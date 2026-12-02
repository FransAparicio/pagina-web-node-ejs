// Catálogo de productos de BootService Store.
// Cada producto tiene un `id` que se usa en la URL /productos/:id
const productos = [
  {
    id: 'laptop-ultrabook-pro',
    name: 'Laptop UltraBook Pro',
    category: 'Computadoras',
    price: 4899,
    badge: 'Más vendido',
    stock: 8,
    sku: 'BS-NB-001',
    rating: 4.8,
    reviews: 126,
    warranty: '12 meses de garantía',
    description: 'Ligera, silenciosa y potente para trabajar todo el día.',
    longDescription: 'La UltraBook Pro combina un chasis de aluminio de 1,2 kg con una pantalla OLED 2.8K y un procesador Intel Core Ultra. Ideal para profesionales que se mueven entre la oficina, la universidad y el hogar sin sacrificar rendimiento ni autonomía.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Procesador', value: 'Intel Core Ultra 7 155H' },
      { label: 'Memoria RAM', value: '16 GB LPDDR5 7467 MHz' },
      { label: 'Almacenamiento', value: 'SSD 512 GB NVMe PCIe 4.0' },
      { label: 'Pantalla', value: '14" 2.8K OLED · 120 Hz' },
      { label: 'Gráficos', value: 'Intel Arc integrada' },
      { label: 'Batería', value: 'Hasta 14 horas · carga rápida 65 W' },
      { label: 'Peso', value: '1,2 kg' },
      { label: 'Sistema operativo', value: 'Windows 11 Home' }
    ],
    features: [
      'Chasis de aluminio ultradelgado resistente a golpes',
      'Teclado retroiluminado y lector de huellas',
      'Wi-Fi 6E y Bluetooth 5.3',
      'Webcam Full HD con obturador de privacidad'
    ]
  },
  {
    id: 'pc-gamer-rtx',
    name: 'PC Gamer RTX',
    category: 'Computadoras',
    price: 12499,
    badge: 'Nuevo',
    stock: 4,
    sku: 'BS-PC-002',
    rating: 4.9,
    reviews: 84,
    warranty: '12 meses de garantía',
    description: 'Máximo rendimiento en juegos, edición y streaming.',
    longDescription: 'Equipo armado y probado por nuestro equipo técnico. Pensado para jugar en 1440p con altas tasas de fotogramas, transmitir en vivo y renderizar video sin cuellos de botella. Incluye cableado gestionado y configuración de BIOS optimizada.',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Procesador', value: 'AMD Ryzen 7 7800X3D' },
      { label: 'Tarjeta gráfica', value: 'NVIDIA RTX 4070 Super 12 GB' },
      { label: 'Memoria RAM', value: '32 GB DDR5 6000 MHz' },
      { label: 'Almacenamiento', value: 'SSD 1 TB NVMe Gen4' },
      { label: 'Refrigeración', value: 'Líquida AIO 240 mm ARGB' },
      { label: 'Fuente', value: '850 W 80+ Gold' },
      { label: 'Conectividad', value: 'Wi-Fi 6E · Ethernet 2.5 GbE' },
      { label: 'Gabinete', value: 'Mid Tower con vidrio templado y RGB' }
    ],
    features: [
      'Listo para jugar en 1440p con DLSS 3',
      'Cableado gestionado y flujo de aire optimizado',
      'Sistema probado con 24 h de estrés',
      'Actualización de componentes disponible a pedido'
    ]
  },
  {
    id: 'monitor-4k-ultrawide',
    name: 'Monitor 4K UltraWide',
    category: 'Periféricos',
    price: 1899,
    badge: 'Novedad',
    stock: 12,
    sku: 'BS-MN-003',
    rating: 4.7,
    reviews: 58,
    warranty: '24 meses de garantía',
    description: 'Colores reales y nitidez para crear sin distracciones.',
    longDescription: 'Monitor UltraWide de 34 pulgadas con resolución 4K, panel IPS y 144 Hz. Su cobertura del 98 % de DCI-P3 y su puerto USB-C con 90 W de carga lo convierten en el centro de cualquier setup creativo.',
    image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Tamaño', value: '34" UltraWide' },
      { label: 'Resolución', value: '3840 × 2160 (4K)' },
      { label: 'Panel', value: 'IPS · 144 Hz · 1 ms' },
      { label: 'Color', value: '98 % DCI-P3 · HDR400' },
      { label: 'Conectividad', value: 'USB-C 90 W · HDMI 2.1 · DP 1.4' },
      { label: 'Ergonomía', value: 'Altura, inclinación y giro ajustables' },
      { label: 'Audio', value: 'Altavoces estéreo integrados 5 W' },
      { label: 'Montaje', value: 'Compatible con VESA 100 × 100' }
    ],
    features: [
      'Ideal para edición de video, diseño y multitarea',
      'Modo lectura y filtro de luz azul',
      'Carga tu laptop con un solo cable USB-C',
      'Compatible con FreeSync y G-Sync'
    ]
  },
  {
    id: 'tarjeta-grafica-rtx',
    name: 'Tarjeta gráfica RTX',
    category: 'Componentes',
    price: 5499,
    badge: 'Popular',
    stock: 6,
    sku: 'BS-GPU-004',
    rating: 4.8,
    reviews: 97,
    warranty: '12 meses de garantía',
    description: 'Ray tracing y máxima tasa de fotogramas.',
    longDescription: 'Potencia gráfica de última generación para gaming competitivo, renderizado 3D y creación de contenido. Triple ventilador y backplate metálico para mantener temperaturas estables incluso en sesiones largas.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Modelo', value: 'RTX 4070 Ti 12 GB GDDR6X' },
      { label: 'Núcleos', value: '7680 CUDA cores' },
      { label: 'Frecuencia boost', value: 'Hasta 2610 MHz' },
      { label: 'Interfaz', value: 'PCIe 4.0 x16' },
      { label: 'Consumo', value: '285 W (recomendado 750 W)' },
      { label: 'Salidas', value: '3 × DisplayPort 1.4a · 1 × HDMI 2.1' },
      { label: 'Refrigeración', value: 'Triple ventilador Axial-Tech' },
      { label: 'Tecnologías', value: 'Ray Tracing · DLSS 3 · Reflex' }
    ],
    features: [
      'Rendimiento 4K con DLSS 3 activado',
      'Backplate de aluminio y PCB reforzado',
      'Modo silencioso con ventiladores semipasivos',
      'Compatible con las principales placas ATX'
    ]
  },
  {
    id: 'memoria-ram-ddr5',
    name: 'Memoria RAM DDR5',
    category: 'Componentes',
    price: 679,
    badge: '',
    stock: 20,
    sku: 'BS-RAM-005',
    rating: 4.6,
    reviews: 143,
    warranty: 'Garantía de por vida',
    description: 'Velocidad y fluidez para multitarea exigente.',
    longDescription: 'Kit de 32 GB (2 × 16 GB) DDR5 a 6000 MHz con perfil EXPO/XMP 3.0. Diseñado para placas AM5 e Intel de 12.ª generación en adelante, con disipador de aluminio de bajo perfil.',
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Capacidad', value: '32 GB (2 × 16 GB)' },
      { label: 'Tipo', value: 'DDR5 UDIMM' },
      { label: 'Velocidad', value: '6000 MHz' },
      { label: 'Latencia', value: 'CL30-36-36-76' },
      { label: 'Voltaje', value: '1,35 V' },
      { label: 'Perfiles', value: 'AMD EXPO · Intel XMP 3.0' },
      { label: 'Disipador', value: 'Aluminio de bajo perfil' },
      { label: 'Compatibilidad', value: 'Placas AM5 y LGA 1700' }
    ],
    features: [
      'Doble canal para máximo ancho de banda',
      'Compatible con iluminación RGB de placa',
      'Ideal para gaming, edición y máquinas virtuales',
      'Instalación sencilla sin herramientas'
    ]
  },
  {
    id: 'disco-ssd-1tb',
    name: 'Disco de almacenamiento 1TB',
    category: 'Componentes',
    price: 899,
    badge: '',
    stock: 18,
    sku: 'BS-SSD-006',
    rating: 4.7,
    reviews: 112,
    warranty: '5 años de garantía',
    description: 'Espacio extra y seguro para tus archivos y proyectos.',
    longDescription: 'SSD NVMe PCIe 4.0 de 1 TB con velocidades de lectura de hasta 7000 MB/s. Arranca el sistema en segundos, acelera cargas de juegos y acelera la exportación de proyectos pesados.',
    image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Capacidad', value: '1 TB' },
      { label: 'Formato', value: 'M.2 2280' },
      { label: 'Interfaz', value: 'NVMe PCIe 4.0 x4' },
      { label: 'Lectura secuencial', value: 'Hasta 7000 MB/s' },
      { label: 'Escritura secuencial', value: 'Hasta 6000 MB/s' },
      { label: 'Resistencia', value: '600 TBW' },
      { label: 'Factor de forma', value: 'Single-sided' },
      { label: 'Compatibilidad', value: 'Laptops y PCs con ranura M.2' }
    ],
    features: [
      'Cifrado AES de 256 bits',
      'Bajo consumo y temperaturas controladas',
      'Compatible con PS5',
      'Incluye software de clonación'
    ]
  },
  {
    id: 'teclado-mecanico-rgb',
    name: 'Teclado mecánico RGB',
    category: 'Periféricos',
    price: 449,
    badge: '',
    stock: 25,
    sku: 'BS-KB-007',
    rating: 4.5,
    reviews: 201,
    warranty: '12 meses de garantía',
    description: 'Precisión y comodidad para trabajar o jugar.',
    longDescription: 'Teclado mecánico con switches red hot-swap, estructura de aluminio y cable USB-C desmontable. Iluminación RGB por tecla configurable y reposamuñecas magnético para jornadas largas.',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Formato', value: 'TKL (sin teclado numérico)' },
      { label: 'Switches', value: 'Mecánicos red · hot-swap' },
      { label: 'Distribución', value: 'Español Latinoamérica' },
      { label: 'Iluminación', value: 'RGB por tecla' },
      { label: 'Conexión', value: 'USB-C desmontable' },
      { label: 'Estructura', value: 'Aluminio con doble capa' },
      { label: 'Extras', value: 'Reposamuñecas magnético' },
      { label: 'Compatibilidad', value: 'Windows · macOS · Linux' }
    ],
    features: [
      'Switches intercambiables en caliente',
      'Perfiles de iluminación guardados en memoria',
      'Anti-ghosting y N-Key Rollover',
      'Teclas ABS de doble inyección'
    ]
  },
  {
    id: 'mouse-inalambrico',
    name: 'Mouse inalámbrico',
    category: 'Periféricos',
    price: 249,
    badge: '',
    stock: 30,
    sku: 'BS-MS-008',
    rating: 4.4,
    reviews: 176,
    warranty: '12 meses de garantía',
    description: 'Sensor de alta precisión y batería de larga duración.',
    longDescription: 'Mouse ultraligero de 60 g con sensor óptico de 26 000 DPI. Conexión dual 2.4 GHz y Bluetooth para cambiar entre dos equipos, con hasta 70 horas de autonomía.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Sensor', value: 'Óptico 26 000 DPI' },
      { label: 'Conexión', value: '2.4 GHz + Bluetooth 5.1' },
      { label: 'Botones', value: '6 programables' },
      { label: 'Batería', value: 'Hasta 70 horas' },
      { label: 'Peso', value: '60 g' },
      { label: 'Switches', value: 'Ópticos de 80 M de clics' },
      { label: 'Deslizamiento', value: 'PTFE de baja fricción' },
      { label: 'Compatibilidad', value: 'Windows · macOS · Linux' }
    ],
    features: [
      'Cambio instantáneo entre dos dispositivos',
      'Carga rápida USB-C en 10 minutos',
      'Memoria interna para perfiles',
      'Diseño simétrico para diestros y zurdos'
    ]
  },
  {
    id: 'audifonos-gamer',
    name: 'Audífonos gamer',
    category: 'Periféricos',
    price: 399,
    badge: '',
    stock: 22,
    sku: 'BS-AU-009',
    rating: 4.6,
    reviews: 134,
    warranty: '12 meses de garantía',
    description: 'Audio envolvente y micrófono con cancelación de ruido.',
    longDescription: 'Audífonos con drivers de 50 mm, sonido envolvente 7.1 virtual y micrófono desmontable con cancelación de ruido. Almohadillas de memory foam para sesiones largas sin fatiga.',
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Drivers', value: 'Neodimio de 50 mm' },
      { label: 'Audio', value: 'Sonido envolvente 7.1 virtual' },
      { label: 'Micrófono', value: 'Desmontable con cancelación de ruido' },
      { label: 'Conexión', value: 'USB-C · USB-A · 3.5 mm' },
      { label: 'Almohadillas', value: 'Memory foam y piel sintética' },
      { label: 'Diadema', value: 'Ajustable con acero' },
      { label: 'Controles', value: 'Volumen y mute en el cable' },
      { label: 'Peso', value: '280 g' }
    ],
    features: [
      'Compatible con PC, consola y móvil',
      'Aislamiento pasivo del ruido exterior',
      'Cable trenzado resistente de 2 m',
      'Software de ecualización incluido'
    ]
  },
  {
    id: 'motherboard-atx',
    name: 'Motherboard ATX',
    category: 'Componentes',
    price: 1299,
    badge: '',
    stock: 9,
    sku: 'BS-MB-010',
    rating: 4.7,
    reviews: 71,
    warranty: '24 meses de garantía',
    description: 'Base sólida para armar o renovar tu PC.',
    longDescription: 'Placa madre ATX con chipset B650, socket AM5 y soporte para DDR5. Dos ranuras M.2 Gen4, Wi-Fi 6 integrado y disipadores de VRM para mantener el rendimiento estable.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Socket', value: 'AMD AM5' },
      { label: 'Chipset', value: 'B650' },
      { label: 'Formato', value: 'ATX' },
      { label: 'Memoria', value: '4 × DDR5 hasta 128 GB' },
      { label: 'Ranuras M.2', value: '2 × PCIe 4.0' },
      { label: 'PCIe', value: 'PCIe 4.0 x16 · PCIe 3.0 x16' },
      { label: 'Red', value: 'Wi-Fi 6 · Ethernet 2.5 GbE' },
      { label: 'USB', value: 'USB-C frontal · 8 puertos traseros' }
    ],
    features: [
      'VRM de 12+2 fases con disipador',
      'BIOS Flashback sin CPU',
      'Iluminación RGB con headers ARGB',
      'Audio de alta definición con amplificador'
    ]
  }
];

function getProductoById(id) {
  return productos.find((producto) => producto.id === id);
}

function getProductosRelacionados(producto, limite = 3) {
  return productos
    .filter((item) => item.category === producto.category && item.id !== producto.id)
    .slice(0, limite);
}

module.exports = {
  productos,
  getProductoById,
  getProductosRelacionados
};

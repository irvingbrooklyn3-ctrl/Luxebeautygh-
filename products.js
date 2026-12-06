
// LUXE BEAUTY GH — PERFUME CATALOGUE
// Supplier: Exclusive Scent
// Confirm product availability and sizes with supplier before accepting orders.

const SIZE_PRICES = {
  "30ml":  { wholesale: 40,  retail: 50 },
  "50ml":  { wholesale: 60,  retail: 70 },
  "60ml":  { wholesale: 80,  retail: 100 },
  "80ml":  { wholesale: 100, retail: 120 },
  "100ml": { wholesale: 330, retail: 350 }
};

function createProduct(id, name, brand, category) {
  const prices = SIZE_PRICES["30ml"];

  return {
    id,
    name,
    brand,
    category,
    size: "30ml",
    price: prices.retail,
    wholesalePrice: prices.wholesale,
    sizePrices: SIZE_PRICES,
    tag: "Perfume Collection",
    description: `${name} by ${brand}. Discover this fragrance at LUXE BEAUTY GH.`,
    image: ""
  };
}

const PRODUCTS = [

  // =====================================
  // MEN'S COLLECTION — 30 PERFUMES
  // =====================================

  createProduct(1, "Asad", "Lattafa", "Men's"),
  createProduct(2, "Fakhar Black", "Lattafa", "Men's"),
  createProduct(3, "Ramz Silver", "Lattafa", "Men's"),
  createProduct(4, "Oud Mood", "Lattafa", "Men's"),
  createProduct(5, "Ameer Al Oudh Intense Oud", "Lattafa", "Men's"),
  createProduct(6, "Qaed Al Fursan", "Lattafa", "Men's"),
  createProduct(7, "Maahir Legacy", "Lattafa", "Men's"),
  createProduct(8, "Hayaati", "Lattafa", "Men's"),
  createProduct(9, "Rave Now", "Lattafa", "Men's"),
  createProduct(10, "His Confession", "Lattafa", "Men's"),

  createProduct(11, "9PM", "Afnan", "Men's"),
  createProduct(12, "Turathi Blue", "Afnan", "Men's"),
  createProduct(13, "Supremacy Not Only Intense", "Afnan", "Men's"),
  createProduct(14, "Modest Une", "Afnan", "Men's"),

  createProduct(15, "Club de Nuit Intense Man", "Armaf", "Men's"),
  createProduct(16, "Club de Nuit Urban Man", "Armaf", "Men's"),
  createProduct(17, "Tres Nuit", "Armaf", "Men's"),
  createProduct(18, "Ventana", "Armaf", "Men's"),

  createProduct(19, "Khamrah Qahwa", "Lattafa", "Men's"),
  createProduct(20, "Eternal Oud", "Lattafa", "Men's"),

  createProduct(21, "Amber Oud Gold Edition", "Al Haramain", "Men's"),
  createProduct(22, "L'Aventure", "Al Haramain", "Men's"),
  createProduct(23, "Detour Noir", "Al Haramain", "Men's"),

  createProduct(24, "Hawas for Him", "Rasasi", "Men's"),
  createProduct(25, "Daarej", "Rasasi", "Men's"),
  createProduct(26, "Shuhrah", "Rasasi", "Men's"),

  createProduct(27, "The Tux", "Maison Alhambra", "Men's"),
  createProduct(28, "Woody Oud", "Maison Alhambra", "Men's"),
  createProduct(29, "Victorioso", "Maison Alhambra", "Men's"),
  createProduct(30, "Avenue", "Maison Alhambra", "Men's"),


  // =====================================
  // WOMEN'S COLLECTION — 30 PERFUMES
  // =====================================

  createProduct(31, "Yara", "Lattafa", "Women's"),
  createProduct(32, "Mayar", "Lattafa", "Women's"),
  createProduct(33, "Yara Tous", "Lattafa", "Women's"),
  createProduct(34, "Eclaire", "Lattafa", "Women's"),
  createProduct(35, "Fakhar Rose", "Lattafa", "Women's"),
  createProduct(36, "Yara Moi", "Lattafa", "Women's"),
  createProduct(37, "Yara Candy", "Lattafa", "Women's"),
  createProduct(38, "Sakeena", "Lattafa", "Women's"),
  createProduct(39, "Her Confession", "Lattafa", "Women's"),
  createProduct(40, "Ansaam Gold", "Lattafa", "Women's"),

  createProduct(41, "Club de Nuit Woman", "Armaf", "Women's"),
  createProduct(42, "Club de Nuit Imperiale", "Armaf", "Women's"),
  createProduct(43, "Le Parfait Pour Femme", "Armaf", "Women's"),
  createProduct(44, "Tres Jour", "Armaf", "Women's"),

  createProduct(45, "9AM Pour Femme", "Afnan", "Women's"),
  createProduct(46, "Modest Deux", "Afnan", "Women's"),
  createProduct(47, "Souvenir Floral Bouquet", "Afnan", "Women's"),
  createProduct(48, "Rare Tiffany", "Afnan", "Women's"),

  createProduct(49, "Lovely Cherie", "Maison Alhambra", "Women's"),
  createProduct(50, "Delilah", "Maison Alhambra", "Women's"),
  createProduct(51, "Bright Peach", "Maison Alhambra", "Women's"),
  createProduct(52, "Pink Velvet", "Maison Alhambra", "Women's"),
  createProduct(53, "Chants Tenderina", "Maison Alhambra", "Women's"),

  createProduct(54, "Hawas for Her", "Rasasi", "Women's"),
  createProduct(55, "Qasamat Ebhar", "Rasasi", "Women's"),

  createProduct(56, "Junoon Noir", "Al Haramain", "Women's"),
  createProduct(57, "Amber Oud Ruby Edition", "Al Haramain", "Women's"),
  createProduct(58, "L'Aventure Femme", "Al Haramain", "Women's"),

  createProduct(59, "La Voie", "Maison Alhambra", "Women's"),
  createProduct(60, "Opera Noir", "Maison Alhambra", "Women's"),


  // =====================================
  // UNISEX COLLECTION — 30 PERFUMES
  // =====================================

  createProduct(61, "Khamrah", "Lattafa", "Unisex"),
  createProduct(62, "Ajwad", "Lattafa", "Unisex"),
  createProduct(63, "Oud for Glory", "Lattafa", "Unisex"),
  createProduct(64, "Bade'e Al Oud Amethyst", "Lattafa", "Unisex"),
  createProduct(65, "Nebras", "Lattafa", "Unisex"),
  createProduct(66, "Liam Grey", "Lattafa", "Unisex"),
  createProduct(67, "Vintage Radio", "Lattafa", "Unisex"),
  createProduct(68, "Ana Abiyedh", "Lattafa", "Unisex"),
  createProduct(69, "Fakhar Extrait", "Lattafa", "Unisex"),
  createProduct(70, "Masa", "Lattafa", "Unisex"),
  createProduct(71, "Bade'e Al Oud Sublime", "Lattafa", "Unisex"),
  createProduct(72, "Bade'e Al Oud Honor and Glory", "Lattafa", "Unisex"),
  createProduct(73, "Ameer Al Oudh", "Lattafa", "Unisex"),
  createProduct(74, "Ejaazi", "Lattafa", "Unisex"),
  createProduct(75, "Musk Mood", "Lattafa", "Unisex"),

  createProduct(76, "Supremacy Silver", "Afnan", "Unisex"),
  createProduct(77, "Supremacy in Oud", "Afnan", "Unisex"),
  createProduct(78, "Rare Carbon", "Afnan", "Unisex"),

  createProduct(79, "Amber Oud Tobacco Edition", "Al Haramain", "Unisex"),
  createProduct(80, "Amber Oud Black Edition", "Al Haramain", "Unisex"),
  createProduct(81, "Amber Oud White Edition", "Al Haramain", "Unisex"),

  createProduct(82, "Oud 24 Hours", "Ard Al Zaafaran", "Unisex"),
  createProduct(83, "Dirham", "Ard Al Zaafaran", "Unisex"),
  createProduct(84, "Midnight Oud", "Ard Al Zaafaran", "Unisex"),

  createProduct(85, "Oud Mood Reminiscence", "Lattafa", "Unisex"),
  createProduct(86, "Raghba", "Lattafa", "Unisex"),
  createProduct(87, "Qaa'ed", "Lattafa", "Unisex"),
  createProduct(88, "Musk Abiyad", "Lattafa", "Unisex"),

  createProduct(89, "Oud Romancea", "Maison Alhambra", "Unisex"),
  createProduct(90, "Tobacco Touch", "Maison Alhambra", "Unisex")

];

// Total products: 90
// Men's: 30 | Women's: 30 | Unisex: 30

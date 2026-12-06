/*
  LUXE BEAUTY GH catalogue
  28 Lattafa fragrances: 10 Men's, 10 Women's, 8 Unisex.
  Prices are suggested Ghana retail prices (GH₵), informed by public Ghana listings.
  Confirm bottle size, authenticity, supplier cost and stock before publishing.
  Product-specific photos were not included in the downloaded website ZIP.
  Add verified product image URLs in the image field when available.
*/
const PRODUCTS = [
  {"id":"lattafa-asad","name":"Asad","brand":"Lattafa","category":"Men's","price":380,"size":"100ml","tag":"Bestseller","description":"A bold, warm Eau de Parfum with a spicy, confident character.",""image": "https://www.justmylook.com/cdn/shop/files/LAT0002.png?v=1758900965"":""},
  {"id":"lattafa-fakhar-black","name":"Fakhar Black","brand":"Lattafa","category":"Men's","price":330,"size":"100ml","tag":"Popular","description":"A polished aromatic fragrance for everyday and evening wear.","image":""},
  {"id":"lattafa-ramz-silver","name":"Ramz Silver","brand":"Lattafa","category":"Men's","price":300,"size":"100ml","tag":"Everyday","description":"A sweet, fresh-leaning fragrance with an expressive presence.","image":""},
  {"id":"lattafa-oud-mood","name":"Oud Mood","brand":"Lattafa","category":"Men's","price":380,"size":"100ml","tag":"Classic","description":"A warm, rich fragrance for those who enjoy deeper scent profiles.","image":""},
  {"id":"lattafa-ameer-al-oud-intense-oud","name":"Ameer Al Oudh Intense Oud","brand":"Lattafa","category":"Men's","price":330,"size":"100ml","tag":"Woody","description":"A warm oud-centred fragrance with a rich, lasting character.","image":""},
  {"id":"lattafa-qaed-al-fursan","name":"Qaed Al Fursan","brand":"Lattafa","category":"Men's","price":300,"size":"90ml","tag":"Fresh","description":"A distinctive fruity-woody fragrance with a bold profile.","image":""},
  {"id":"lattafa-maahir-legacy","name":"Maahir Legacy","brand":"Lattafa","category":"Men's","price":360,"size":"100ml","tag":"Fresh edit","description":"A fresh aromatic fragrance suited to daytime and warm-weather wear.","image":""},
  {"id":"lattafa-hayaati-black","name":"Hayaati Black","brand":"Lattafa","category":"Men's","price":280,"size":"100ml","tag":"Modern","description":"A versatile, contemporary fragrance for daily use.","image":""},
  {"id":"rave-now-men","name":"Rave Now Men","brand":"Lattafa","category":"Men's","price":300,"size":"100ml","tag":"Energetic","description":"A bright fruity fragrance with a confident, modern feel.","image":""},
  {"id":"lattafa-his-confession","name":"His Confession","brand":"Lattafa","category":"Men's","price":500,"size":"100ml","tag":"Premium","description":"A sophisticated fragrance from Lattafa's Confession collection.","image":""},
  {"id":"lattafa-yara","name":"Yara","brand":"Lattafa","category":"Women's","price":380,"size":"100ml","tag":"Popular","description":"A soft, sweet and feminine fragrance for everyday wear.","image":""},
  {"id":"lattafa-mayar","name":"Mayar","brand":"Lattafa","category":"Women's","price":370,"size":"100ml","tag":"Popular","description":"A bright, feminine fragrance with a playful character.","image":""},
  {"id":"lattafa-yara-tous","name":"Yara Tous","brand":"Lattafa","category":"Women's","price":380,"size":"100ml","tag":"Tropical","description":"A lively, tropical-leaning fragrance with a sunny character.","image":""},
  {"id":"lattafa-eclaire","name":"Eclaire","brand":"Lattafa","category":"Women's","price":450,"size":"100ml","tag":"Bestseller","description":"A sweet gourmand fragrance with a creamy, dessert-like character.","image":""},
  {"id":"lattafa-fakhar-rose","name":"Fakhar Rose","brand":"Lattafa","category":"Women's","price":330,"size":"100ml","tag":"Elegant","description":"A floral feminine fragrance for day-to-evening wear.","image":""},
  {"id":"lattafa-yara-moi","name":"Yara Moi","brand":"Lattafa","category":"Women's","price":400,"size":"100ml","tag":"Signature","description":"A warm, soft fragrance with an elegant feminine feel.","image":""},
  {"id":"lattafa-yara-candy","name":"Yara Candy","brand":"Lattafa","category":"Women's","price":500,"size":"100ml","tag":"Sweet","description":"A playful sweet fragrance from the Yara collection.","image":""},
  {"id":"lattafa-sakeena","name":"Sakeena","brand":"Lattafa","category":"Women's","price":550,"size":"100ml","tag":"Premium","description":"A distinctive feminine fragrance with a rich, expressive character.","image":""},
  {"id":"lattafa-her-confession","name":"Her Confession","brand":"Lattafa","category":"Women's","price":500,"size":"100ml","tag":"Premium","description":"A refined feminine fragrance from Lattafa's Confession collection.","image":""},
  {"id":"lattafa-ansaam-gold","name":"Ansaam Gold","brand":"Lattafa","category":"Women's","price":500,"size":"100ml","tag":"Luxury edit","description":"A warm, elegant fragrance with a polished, luxurious presence.","image":""},
  {"id":"lattafa-khamrah","name":"Khamrah","brand":"Lattafa","category":"Unisex","price":450,"size":"100ml","tag":"Bestseller","description":"A rich gourmand fragrance with warm spice and a sweet character.","image":""},
  {"id":"lattafa-ajwad","name":"Ajwad","brand":"Lattafa","category":"Unisex","price":350,"size":"60ml","tag":"Popular","description":"A smooth, expressive fragrance designed to be enjoyed by all.","image":""},
  {"id":"lattafa-oud-for-glory","name":"Oud for Glory","brand":"Lattafa","category":"Unisex","price":400,"size":"100ml","tag":"Woody","description":"A bold oud fragrance with a deep, distinctive character.","image":""},
  {"id":"lattafa-badee-amethyst","name":"Bade'e Al Oud Amethyst","brand":"Lattafa","category":"Unisex","price":400,"size":"100ml","tag":"Signature","description":"A rich floral-oud fragrance with a confident presence.","image":""},
  {"id":"lattafa-nebras","name":"Nebras","brand":"Lattafa","category":"Unisex","price":480,"size":"100ml","tag":"Sweet","description":"A warm gourmand fragrance with a sweet, cosy character.","image":""},
  {"id":"lattafa-liam-grey","name":"Liam Grey","brand":"Lattafa","category":"Unisex","price":380,"size":"100ml","tag":"Modern","description":"A smooth, balanced fragrance with an understated character.","image":""},
  {"id":"lattafa-vintage-radio","name":"Vintage Radio","brand":"Lattafa","category":"Unisex","price":650,"size":"100ml","tag":"Premium","description":"A distinctive premium fragrance with a bold, memorable profile.","image":""},
  {"id":"lattafa-ana-abiyedh","name":"Ana Abiyedh","brand":"Lattafa","category":"Unisex","price":330,"size":"60ml","tag":"Everyday","description":"A versatile fragrance with a clean, easy-to-wear character.","image":""},
];

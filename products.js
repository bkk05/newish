// Sample data. Condition is "New", "Excellent", "Good" or "Fair".

const products = [
  {
    name: "Folded shoulder bag", designer: "Maren Holt", category: "Bags", color: "Black",
    listings: [
      { store: "Northline", condition: "New", price: 1450, shipping: 0 },
      { store: "Parcel Street", condition: "New", price: 1395, shipping: 20 },
      { store: "Second Row", condition: "Good", price: 840, shipping: 25 }
    ]
  },
  {
    name: "Small bucket bag", designer: "Maren Holt", category: "Bags", color: "Tan",
    listings: [
      { store: "Northline", condition: "New", price: 980, shipping: 0 },
      { store: "Reworn", condition: "Excellent", price: 815, shipping: 15 }
    ]
  },
  {
    name: "Canvas weekender", designer: "Tessel", category: "Bags", color: "Olive",
    listings: [
      { store: "Parcel Street", condition: "New", price: 620, shipping: 20 },
      { store: "Second Row", condition: "Fair", price: 270, shipping: 35 },
      { store: "Reworn", condition: "Good", price: 430, shipping: 15 }
    ]
  },
  {
    name: "Square-toe loafers", designer: "Casa Lume", category: "Shoes", color: "Brown",
    listings: [
      { store: "Northline", condition: "New", price: 690, shipping: 0 },
      { store: "Reworn", condition: "Excellent", price: 440, shipping: 15 }
    ]
  },
  {
    name: "Suede ankle boots", designer: "Casa Lume", category: "Shoes", color: "Sand",
    listings: [
      { store: "Northline", condition: "New", price: 875, shipping: 0 },
      { store: "Parcel Street", condition: "New", price: 890, shipping: 20 },
      { store: "Second Row", condition: "Fair", price: 510, shipping: 25 }
    ]
  },
  {
    name: "Low leather sneakers", designer: "Tessel", category: "Shoes", color: "White",
    listings: [
      { store: "Parcel Street", condition: "New", price: 385, shipping: 20 },
      { store: "Reworn", condition: "Good", price: 210, shipping: 15 }
    ]
  },
  {
    name: "Wool overcoat", designer: "Okoro Reed", category: "Outerwear", color: "Charcoal",
    listings: [
      { store: "Northline", condition: "New", price: 1890, shipping: 0 },
      { store: "Second Row", condition: "Excellent", price: 1120, shipping: 30 },
      { store: "Reworn", condition: "Good", price: 995, shipping: 25 }
    ]
  },
  {
    name: "Cropped leather jacket", designer: "Okoro Reed", category: "Outerwear", color: "Black",
    listings: [
      { store: "Northline", condition: "New", price: 2250, shipping: 0 },
      { store: "Second Row", condition: "Good", price: 1690, shipping: 30 }
    ]
  },
  {
    name: "Waxed field jacket", designer: "Tessel", category: "Outerwear", color: "Navy",
    listings: [
      { store: "Reworn", condition: "Good", price: 340, shipping: 20 },
      { store: "Second Row", condition: "Fair", price: 260, shipping: 25 }
    ]
  },
  {
    name: "Merino crewneck", designer: "Okoro Reed", category: "Knitwear", color: "Grey",
    listings: [
      { store: "Northline", condition: "New", price: 420, shipping: 0 },
      { store: "Reworn", condition: "Excellent", price: 285, shipping: 10 }
    ]
  },
  {
    name: "Cable knit cardigan", designer: "Maren Holt", category: "Knitwear", color: "Cream",
    listings: [
      { store: "Northline", condition: "New", price: 760, shipping: 0 },
      { store: "Parcel Street", condition: "New", price: 720, shipping: 20 },
      { store: "Second Row", condition: "Good", price: 520, shipping: 15 }
    ]
  },
  {
    name: "Ribbed polo", designer: "Casa Lume", category: "Knitwear", color: "Rust",
    listings: [
      { store: "Northline", condition: "New", price: 395, shipping: 0 },
      { store: "Parcel Street", condition: "New", price: 360, shipping: 20 }
    ]
  }
];

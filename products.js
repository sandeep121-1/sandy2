const products = [
  {
    id: "cozy-fleece",
    name: "CozySteps Premium Fleece-Lined Memory Foam Winter Slippers",
    brand: "CozySteps",
    category: "Cozy Winter",
    price: 24.99,
    originalPrice: 39.99,
    rating: 4.8,
    ratingCount: 1842,
    badge: "Best Seller",
    image: "images/fleece_slippers.png",
    description: "Experience ultimate warmth and luxury with the CozySteps Fleece-Lined Memory Foam Slippers. Crafted with ultra-soft coral fleece lining and high-density memory foam, these slippers contour to your feet for custom comfort. The durable, non-slip rubber sole makes them perfect for transitioning from bed to breakfast, or stepping out to grab the morning mail.",
    highlights: [
      "Ultra-Soft Coral Fleece Lining: Keeps feet warm and comfortable on cold winter mornings.",
      "High-Density Memory Foam: Triple-layer cushioning provides orthopedic support and relieves foot pressure.",
      "Indoor & Outdoor Rubber Sole: Non-slip textured bottom prevents sliding and protects floors from scratches.",
      "Breathable Knit Upper: Wicks away moisture to prevent sweating and odors.",
      "Machine Washable: Easy to clean and maintain for long-term freshness."
    ],
    specifications: {
      "Outer Material": "Premium Cable Knit & Coral Fleece",
      "Sole Material": "Non-Slip Thermoplastic Rubber (TPR)",
      "Closure Type": "Slip-on",
      "Shoe Width": "Medium",
      "Care Instructions": "Machine Wash Cold, Air Dry"
    },
    colors: [
      { name: "Cream White", class: "cream", hueShift: 0, saturation: 100, brightness: 100 },
      { name: "Charcoal Gray", class: "charcoal", hueShift: 0, saturation: 0, brightness: 40 },
      { name: "Soft Blush Pink", class: "blush", hueShift: 320, saturation: 110, brightness: 105 },
      { name: "Navy Blue", class: "navy", hueShift: 210, saturation: 80, brightness: 50 }
    ],
    sizes: ["US Men 7 / Women 8.5", "US Men 8 / Women 9.5", "US Men 9 / Women 10.5", "US Men 10 / Women 11.5", "US Men 11 / Women 12.5", "US Men 12 / Women 13.5"],
    reviews: [
      {
        username: "Sarah M.",
        rating: 5,
        date: "June 14, 2026",
        title: "Like walking on fluffy clouds!",
        comment: "I bought these to help with my hardwood floors, and they are incredible. The fleece lining is so soft, and the memory foam actually holds its shape instead of flattening out immediately. Highly recommend!",
        verified: true
      },
      {
        username: "David K.",
        rating: 4,
        date: "May 28, 2026",
        title: "Very warm and cozy, sole is sturdy",
        comment: "Excellent slippers. The sole is thick enough that I can step outside on the porch without getting my feet wet. They run slightly snug because of the thick fleece, so maybe size up if you are between sizes.",
        verified: true
      },
      {
        username: "Jessica L.",
        rating: 5,
        date: "April 10, 2026",
        title: "Best purchase this winter",
        comment: "I wear these all day working from home. They look premium and feel premium. Machine washed them twice already and they came out looking brand new.",
        verified: false
      }
    ]
  },
  {
    id: "summer-slides",
    name: "CloudWalk Ergonomic EVA Summer Slide Sandals",
    brand: "CloudWalk",
    category: "Summer Slide",
    price: 19.99,
    originalPrice: 29.99,
    rating: 4.6,
    ratingCount: 3412,
    badge: "Amazon's Choice",
    image: "images/summer_slides.png",
    description: "Lightweight, waterproof, and extremely soft, the CloudWalk EVA Slides are the ultimate casual sandals. Designed with an ergonomic 1.7-inch thick sole that provides excellent arch support and shock absorption. Whether you're heading to the beach, lounging pool-side, or resting your feet after a heavy workout, these slippers deliver cloud-like comfort with every step.",
    highlights: [
      "Ultra-Resilient EVA Material: Hypoallergenic, lightweight, and flexible compression-resistant foam.",
      "1.7-Inch Thick Sole: Provides excellent cushioning, bounce-back, and joint protection.",
      "Ergonomic Footbed: Curved design matches the contours of your feet to prevent pressure points.",
      "Anti-Slip Grip Pattern: Wave-textured tread provides superior slip resistance on wet surfaces.",
      "Quick Drying & Waterproof: Perfect for showers, pool, beach, gym, and outdoor use."
    ],
    specifications: {
      "Material": "Ethylene Vinyl Acetate (EVA)",
      "Sole Thickness": "1.7 Inches (4.3 cm)",
      "Closure Type": "Slip-on",
      "Water Resistance": "100% Waterproof",
      "Weight": "Approx. 4.8 oz per shoe"
    },
    colors: [
      { name: "Navy Blue", class: "navy", hueShift: 0, saturation: 100, brightness: 100 },
      { name: "Sage Green", class: "sage", hueShift: 100, saturation: 70, brightness: 90 },
      { name: "Sand Beige", class: "sand", hueShift: 35, saturation: 40, brightness: 120 },
      { name: "Jet Black", class: "black", hueShift: 0, saturation: 0, brightness: 15 }
    ],
    sizes: ["US 6-7", "US 7.5-8.5", "US 9-10", "US 10.5-11.5", "US 12-13"],
    reviews: [
      {
        username: "Michael R.",
        rating: 5,
        date: "June 20, 2026",
        title: "Unbelievable cushion",
        comment: "I have plantar fasciitis and these are the only shoes I wear inside the house now. It feels like walking on marshmallows. Excellent arch support.",
        verified: true
      },
      {
        username: "Emma D.",
        rating: 4,
        date: "June 02, 2026",
        title: "Great pool slides, very comfy",
        comment: "Super lightweight and water slides right off. Only downside is they make a slight squeaking noise when wet, but that goes away quickly once they dry.",
        verified: true
      }
    ]
  },
  {
    id: "leather-luxury",
    name: "SlipperZone Luxury Hand-Stitched Leather Moccasin Slippers",
    brand: "SlipperZone",
    category: "Leather Luxury",
    price: 49.99,
    originalPrice: 75.00,
    rating: 4.9,
    ratingCount: 856,
    badge: "Top Rated",
    image: "images/leather_slippers.png",
    description: "Indulge in sophisticated comfort with the SlipperZone Hand-Stitched Leather Slippers. Made from premium top-grain cowhide leather, these slippers offer timeless moccasin styling with a modern memory foam comfort system. The genuine suede interior provides a breathable, skin-friendly fit, while the subtle contrast stitching highlights the master craftsmanship.",
    highlights: [
      "Genuine Top-Grain Leather: Rich, supple leather upper that ages beautifully and molds to your feet.",
      "Hand-Sewn Craftsmanship: Precision double stitching ensures long-lasting durability and classic style.",
      "Suede Leather Lining: Naturally absorbs moisture to keep your feet dry, cool, and odorless.",
      "Dual-Density Cushioning: Combined memory foam and latex layers for superior shock absorption.",
      "Low-Profile Rubber Sole: Flexible, driving-shoe inspired tread allows light outdoor wear."
    ],
    specifications: {
      "Upper Material": "Premium Top-Grain Cowhide Leather",
      "Lining Material": "Genuine Suede",
      "Insole": "Dual-Density Memory Foam & Latex",
      "Outsole": "Flexible Anti-Slip Rubber",
      "Stitching": "Hand-stitched heavy nylon thread"
    },
    colors: [
      { name: "Dark Chocolate Brown", class: "brown", hueShift: 0, saturation: 100, brightness: 100 },
      { name: "Chestnut Tan", class: "tan", hueShift: 20, saturation: 120, brightness: 110 },
      { name: "Classic Onyx Black", class: "black", hueShift: 0, saturation: 0, brightness: 20 }
    ],
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
    reviews: [
      {
        username: "Robert H.",
        rating: 5,
        date: "May 15, 2026",
        title: "Worth every penny!",
        comment: "These are the best slippers I have ever owned. The leather is premium and feels very expensive. They are comfortable and have a sturdy sole so I can wear them outside to get the mail. Fit perfectly true to size.",
        verified: true
      },
      {
        username: "Arthur P.",
        rating: 5,
        date: "April 05, 2026",
        title: "Very classy and comfortable",
        comment: "Bought these as a gift for my husband. He absolutely loves them and wears them constantly. They look very stylish, much better than cheap cloth slippers.",
        verified: true
      }
    ]
  },
  {
    id: "ortho-comfort",
    name: "OrthoFlex Ergonomic Arch Support Orthotic Slippers",
    brand: "OrthoFlex",
    category: "Orthotic Care",
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.7,
    ratingCount: 1520,
    badge: "Amazon's Choice",
    image: "images/orthotic_slippers.png",
    description: "Designed in collaboration with podiatrists, the OrthoFlex Orthotic Slippers offer therapeutic relief for foot, heel, and knee pain. Featuring a medical-grade orthotic arch support system and an adjustable velcro strap to accommodate all instep heights. Made of breathable microfiber, these slippers keep your feet supported, stable, and pain-free throughout the day.",
    highlights: [
      "Podiatrist-Designed Arch Support: Clinically proven to realign stride, reduce pronation, and relieve heel pain (plantar fasciitis).",
      "Adjustable Hook & Loop Strap: Allows custom tightening for a secure, non-slip fit and accommodates swollen feet.",
      "Deep Heel Cup: Stabilizes the heel, absorbs shock, and distributes pressure evenly.",
      "Breathable Microfiber Upper: Soft, skin-friendly fabric prevents chafing and temperature buildup.",
      "Orthopedic Cushioning Midsole: Polyurethane midsole provides lasting shock absorption and structure."
    ],
    specifications: {
      "Upper Material": "Breathable Microfiber Fabric",
      "Arch Support": "Orthotic Arch Profile (0.8 inches high)",
      "Closure Type": "Adjustable Hook & Loop Velcro",
      "Outsole": "Structured Anti-skid Rubber",
      "Recommended For": "Plantar Fasciitis, Flat Feet, Heel Pain, Pronation"
    },
    colors: [
      { name: "Heather Grey", class: "grey", hueShift: 0, saturation: 100, brightness: 100 },
      { name: "Navy Blue", class: "navy", hueShift: 215, saturation: 80, brightness: 65 },
      { name: "Plum Burgundy", class: "plum", hueShift: 330, saturation: 70, brightness: 60 }
    ],
    sizes: ["US Men 8 / Women 9.5", "US Men 9 / Women 10.5", "US Men 10 / Women 11.5", "US Men 11 / Women 12.5", "US Men 12 / Women 13.5"],
    reviews: [
      {
        username: "Linda G.",
        rating: 5,
        date: "June 18, 2026",
        title: "Life-saver for flat feet",
        comment: "My feet used to ache constantly after standing in the kitchen. These slippers have amazing arch support. The velcro strap is great because I can adjust it when my feet swell. Highly recommend if you have foot pain.",
        verified: true
      },
      {
        username: "James T.",
        rating: 4,
        date: "June 08, 2026",
        title: "Very supportive, structured sole",
        comment: "These are very solid slippers. The arch is quite firm, which is exactly what I needed. It takes a few days to get used to the arch shape, but once you do, they feel great. Quality velcro strap.",
        verified: true
      }
    ]
  }
];

// Export for module systems or attach to window for simple browser scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
} else {
  window.products = products;
}

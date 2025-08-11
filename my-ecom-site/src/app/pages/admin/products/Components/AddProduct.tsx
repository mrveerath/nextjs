"use client";
import { IManufacturer, IProductVariant } from "@/models/product.model";
import { Form, Input, Button, Checkbox, Textarea, Select, SelectItem } from "@heroui/react";
import { use, useEffect, useState } from "react";
import { FaPlus, FaTrash, FaTag, FaInfo, FaRuler, FaIndustry, FaSave, FaUndo, FaTimes, FaImage, FaBox } from "react-icons/fa";

// Interfaces
export interface IDimensions {
  length?: number;
  width?: number;
  height?: number;
}

export interface ICategory {
  main: string;
  sub: string;
  subSub: string;
}

export interface IFormData {
  name: string;
  description: string;
  basePrice: string;
  stock: string;
  category: ICategory;
  isActive: boolean;
  weight: string;
}

export interface IProduct {
  name: string;
  description: string;
  basePrice: number;
  stock: number;
  category: ICategory;
  isActive: boolean;
  weight?: number;
  variants: IProductVariant[];
  tags: string[];
  dimensions?: IDimensions;
  sku?: string;
  images?: string[];
  manufacturer: IManufacturer;
}

interface ICategoryItem {
  name: string;
  options?: string[];
}

interface ISubCategory {
  name: string;
  items: ICategoryItem[] | string[];
}

interface IMainCategory {
  name: string;
  subcategories: ISubCategory[];
}

export default function AddProduct({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (product: IProduct) => void;
}): React.ReactElement {
  const [variants, setVariants] = useState<IProductVariant[]>([{ name: "Color", value: "Red", additionalPrice: 0, stock: 0 }]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState<string>("");
  const [sku, setSku] = useState<string>("");
  const [imageInput, setImageInput] = useState<string>("");
  const [images, setImages] = useState<string[]>([]);
  const [manufacturer, setManufacturer] = useState<IManufacturer>({
    name: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
    country: "",
  });
  const [formData, setFormData] = useState<IFormData>({
    name: "",
    description: "",
    basePrice: "",
    stock: "",
    category: { main: "", sub: "", subSub: "" },
    isActive: true,
    weight: "",
  });

  const categoriesArray: IMainCategory[] =
    [
      {
        name: "Clothing",
        subcategories: [
          {
            name: "Men’s",
            items: [
              { name: "Shirts", options: ["T-Shirts", "Dress Shirts", "Polos", "Flannel", "Henleys"] },
              { name: "Pants", options: ["Jeans", "Chinos", "Shorts", "Cargo Pants", "Joggers"] },
              { name: "Jackets", options: ["Blazers", "Hoodies", "Coats", "Raincoats", "Denim Jackets"] },
              { name: "Suits", options: ["Two-Piece", "Tuxedos", "Slim Fit"] },
              { name: "Activewear", options: ["Gym Shorts", "Tracksuits", "Compression Gear", "Running Shirts"] },
              { name: "Underwear & Socks", options: ["Boxers", "Briefs", "Socks", "Thermal Underwear"] },
              { name: "Sleepwear", options: ["Pajamas", "Robes", "Sleep Shorts"] },
              { name: "Swimwear", options: ["Trunks", "Board Shorts", "Rash Guards"] },
              { name: "Shoes", options: ["Sneakers", "Formal Shoes", "Boots", "Sandals", "Loafers"] },
              { name: "Accessories", options: ["Ties", "Belts", "Hats", "Wallets", "Cufflinks"] },
              { name: "Eco-Friendly", options: ["Organic Cotton Shirts", "Recycled Polyester Jackets", "Hemp Pants"] },
            ],
          },
          {
            name: "Women’s",
            items: [
              { name: "Tops", options: ["Blouses", "T-Shirts", "Tank Tops", "Sweaters", "Tunics"] },
              { name: "Dresses", options: ["Casual", "Evening", "Maxi", "Sundresses", "Wrap Dresses"] },
              { name: "Pants", options: ["Leggings", "Jeans", "Skirts", "Capris", "Palazzo Pants"] },
              { name: "Outerwear", options: ["Coats", "Cardigans", "Jackets", "Ponchos", "Trench Coats"] },
              { name: "Activewear", options: ["Sports Bras", "Yoga Pants", "Running Shorts", "Tank Tops"] },
              { name: "Lingerie & Sleepwear", options: ["Bras", "Panties", "Pajamas", "Nightgowns", "Camisoles"] },
              { name: "Maternity Wear", options: ["Maternity Dresses", "Maternity Tops", "Maternity Jeans", "Nursing Bras"] },
              { name: "Shoes", options: ["Heels", "Flats", "Sandals", "Wedges", "Ankle Boots"] },
              { name: "Accessories", options: ["Scarves", "Jewelry", "Handbags", "Sunglasses", "Hair Clips"] },
              { name: "Eco-Friendly", options: ["Bamboo Leggings", "Sustainable Dresses", "Recycled Wool Coats"] },
            ],
          },
          {
            name: "Kids’",
            items: [
              { name: "Boys", options: ["T-Shirts", "Pants", "Jackets", "Swimwear", "School Uniforms"] },
              { name: "Girls", options: ["Dresses", "Tops", "Skirts", "Leggings", "Dancewear"] },
              { name: "Babies", options: ["Onesies", "Bibs", "Sleepwear", "Booties", "Rompers"] },
              { name: "Shoes", options: ["Sneakers", "Sandals", "Slippers", "Rain Boots"] },
              { name: "Eco-Friendly", options: ["Organic Cotton Onesies", "Recycled Fabric Jackets", "Biodegradable Shoes"] },
            ],
          },
          { name: "Unisex", items: ["T-Shirts", "Hoodies", "Caps", "Sweatshirts", "Overalls"] },
          { name: "Luxury Apparel", items: ["Designer Shirts", "Couture Dresses", "Premium Outerwear"] },
        ],
      },
      {
        name: "Electronics",
        subcategories: [
          {
            name: "Computers & Laptops",
            items: [
              { name: "Laptops", options: ["Gaming", "Ultrabooks", "Chromebooks", "2-in-1s"] },
              { name: "Desktops", options: ["All-in-Ones", "Towers", "Mini PCs", "Workstations"] },
              { name: "Computer Components", options: ["CPUs", "Graphics Cards", "RAM", "Storage Drives", "Motherboards"] },
              { name: "Accessories", options: ["Keyboards", "Mice", "Monitors", "Webcams", "Cooling Pads"] },
            ],
          },
          {
            name: "Mobile Devices",
            items: [
              { name: "Smartphones", options: ["Android", "iOS", "Foldable Phones"] },
              { name: "Tablets", options: ["Standard", "Kids", "Drawing Tablets"] },
              { name: "Accessories", options: ["Cases", "Chargers", "Screen Protectors", "Headsets", "Stylus Pens"] },
            ],
          },
          {
            name: "Audio",
            items: [
              { name: "Headphones", options: ["Over-Ear", "In-Ear", "Noise-Cancelling", "Gaming Headsets"] },
              { name: "Speakers", options: ["Bluetooth", "Smart Speakers", "Soundbars", "Portable"] },
              { name: "Earbuds", options: ["Wired", "Wireless", "True Wireless"] },
            ],
          },
          {
            name: "Cameras",
            items: [
              { name: "DSLR & Mirrorless", options: [] },
              { name: "Point-and-Shoot", options: [] },
              { name: "Action Cameras", options: [] },
              { name: "Drones", options: ["Camera Drones", "Racing Drones"] },
              { name: "Accessories", options: ["Lenses", "Tripods", "Bags", "Memory Cards", "Gimbals"] },
            ],
          },
          {
            name: "Home Electronics",
            items: [
              { name: "TVs", options: ["LED", "OLED", "Smart TVs", "4K TVs", "Projectors"] },
              { name: "Home Theater Systems", options: ["Receivers", "Speakers", "Subwoofers"] },
              { name: "Streaming Devices", options: ["Roku", "Fire Stick", "Chromecast", "Apple TV"] },
            ],
          },
          {
            name: "Gaming",
            items: [
              { name: "Consoles", options: ["PlayStation", "Xbox", "Nintendo", "Retro Consoles"] },
              { name: "Games", options: ["Action", "Adventure", "Sports", "Simulation"] },
              { name: "Accessories", options: ["Controllers", "Headsets", "VR Gear", "Gaming Chairs"] },
            ],
          },
          {
            name: "Wearables",
            items: [
              { name: "Smartwatches", options: ["Fitness", "Fashion", "Kids"] },
              { name: "Fitness Trackers", options: [] },
              { name: "Accessories", options: ["Bands", "Chargers", "Screen Protectors"] },
            ],
          },
          {
            name: "Smart Home Devices",
            items: [
              { name: "Smart Lighting", options: ["Bulbs", "Strips", "Panels"] },
              { name: "Smart Security", options: ["Cameras", "Doorbells", "Locks"] },
              { name: "Smart Thermostats", options: [] },
              { name: "Smart Plugs", options: [] },
              { name: "Voice Assistants", options: ["Echo", "Google Nest", "HomePod"] },
            ],
          },
          { name: "Eco-Friendly", items: ["Energy-Saving Chargers", "Recycled Plastic Accessories", "Solar-Powered Gadgets"] },
        ],
      },
      {
        name: "Home & Kitchen",
        subcategories: [
          {
            name: "Furniture",
            items: [
              { name: "Living Room", options: ["Sofas", "Coffee Tables", "TV Stands", "Recliners", "Sectionals"] },
              { name: "Bedroom", options: ["Beds", "Dressers", "Nightstands", "Mattresses", "Wardrobes"] },
              { name: "Dining Room", options: ["Tables", "Chairs", "Bar Stools", "Buffets"] },
              { name: "Office", options: ["Desks", "Chairs", "Shelves", "Bookcases"] },
            ],
          },
          {
            name: "Decor",
            items: [
              { name: "Wall Art", options: ["Paintings", "Posters", "Mirrors", "Wall Decals"] },
              { name: "Lighting", options: ["Lamps", "Chandeliers", "String Lights", "Ceiling Fans"] },
              { name: "Rugs & Carpets", options: ["Area Rugs", "Runners"] },
              { name: "Plants & Vases", options: ["Artificial Plants", "Pots", "Terrariums"] },
              { name: "Window Treatments", options: ["Curtains", "Blinds", "Shades", "Shutters"] },
            ],
          },
          {
            name: "Kitchen",
            items: [
              { name: "Cookware", options: ["Pans", "Pots", "Bakeware", "Pressure Cookers"] },
              { name: "Appliances", options: ["Blenders", "Microwaves", "Coffee Makers", "Toasters", "Air Fryers"] },
              { name: "Utensils", options: ["Cutlery", "Spatulas", "Knives", "Cooking Spoons"] },
              { name: "Storage", options: ["Containers", "Shelves", "Spice Racks", "Canisters"] },
              { name: "Dining", options: ["Plates", "Glasses", "Mugs", "Flatware Sets"] },
            ],
          },
          {
            name: "Bedding & Bath",
            items: [
              { name: "Bedding", options: ["Sheets", "Comforters", "Pillows", "Blankets", "Mattress Toppers"] },
              { name: "Towels", options: ["Bath", "Hand", "Beach", "Washcloths"] },
              { name: "Bath Accessories", options: ["Mats", "Shower Curtains", "Soap Dispensers", "Vanity Trays"] },
            ],
          },
          {
            name: "Appliances",
            items: [
              { name: "Kitchen Appliances", options: ["Refrigerators", "Ovens", "Dishwashers", "Freezers"] },
              { name: "Home Appliances", options: ["Washing Machines", "Dryers", "Vacuum Cleaners", "Irons"] },
            ],
          },
          {
            name: "Storage & Organization",
            items: [
              { name: "Shelves", options: ["Wall Shelves", "Freestanding"] },
              { name: "Bins & Baskets", options: ["Plastic", "Wicker"] },
              { name: "Closet Systems", options: ["Hangers", "Shoe Racks"] },
              { name: "Under-Bed Storage", options: [] },
            ],
          },
          { name: "Cleaning Supplies", items: ["Brooms", "Mops", "Vacuum Bags", "Cleaning Solutions", "Dusters"] },
          { name: "Eco-Friendly", items: ["Bamboo Furniture", "Biodegradable Cleaning Products", "Recycled Rugs"] },
        ],
      },
      {
        name: "Beauty & Personal Care",
        subcategories: [
          { name: "Skincare", items: ["Cleansers", "Moisturizers", "Serums", "Sunscreen", "Masks", "Toners"] },
          { name: "Skincare Tools", items: ["Facial Rollers", "Dermaplaners", "Cleansing Brushes", "LED Masks"] },
          {
            name: "Makeup",
            items: [
              { name: "Face", options: ["Foundation", "Blush", "Concealer", "Powder"] },
              { name: "Eyes", options: ["Mascara", "Eyeshadow", "Eyeliner", "Brow Pencils"] },
              { name: "Lips", options: ["Lipstick", "Gloss", "Lip Balm", "Liners"] },
            ],
          },
          {
            name: "Haircare",
            items: [
              { name: "Shampoo & Conditioner", options: ["Dry Shampoo", "Deep Conditioners"] },
              { name: "Styling", options: ["Gels", "Sprays", "Waxes", "Heat Protectants"] },
              { name: "Tools", options: ["Dryers", "Straighteners", "Curlers", "Brushes"] },
            ],
          },
          { name: "Fragrances", items: ["Perfumes", "Colognes", "Body Mists", "Gift Sets", "Solid Perfumes"] },
          {
            name: "Personal Care",
            items: [
              { name: "Oral Care", options: ["Toothbrushes", "Toothpaste", "Floss", "Mouthwash"] },
              { name: "Shaving", options: ["Razors", "Creams", "Trimmers", "Aftershave"] },
              { name: "Beard Care", options: ["Oils", "Balms", "Combs", "Beard Wash"] },
              { name: "Nail Care", options: ["Polish", "Clippers", "Files", "Manicure Kits"] },
              { name: "Deodorants", options: ["Roll-On", "Stick", "Natural"] },
              { name: "Bath & Body", options: ["Soaps", "Body Wash", "Lotions", "Scrubs"] },
            ],
          },
          { name: "Eco-Friendly", items: ["Organic Skincare", "Reusable Makeup Pads", "Biodegradable Razors"] },
        ],
      },
      {
        name: "Sports & Outdoors",
        subcategories: [
          {
            name: "Fitness",
            items: [
              { name: "Equipment", options: ["Treadmills", "Dumbbells", "Resistance Bands", "Kettlebells"] },
              { name: "Apparel", options: ["Running Shoes", "Gym Wear", "Swimwear", "Compression Socks"] },
              { name: "Accessories", options: ["Yoga Mats", "Water Bottles", "Gym Bags", "Fitness Trackers"] },
            ],
          },
          {
            name: "Outdoor Gear",
            items: [
              { name: "Camping", options: ["Tents", "Sleeping Bags", "Camp Chairs", "Stoves"] },
              { name: "Hiking", options: ["Backpacks", "Boots", "Trekking Poles", "Compasses"] },
              { name: "Fishing", options: ["Rods", "Tackle Boxes", "Bait", "Reels"] },
            ],
          },
          {
            name: "Sports",
            items: [
              { name: "Team Sports", options: ["Soccer Balls", "Basketballs", "Volleyballs", "Baseballs"] },
              { name: "Individual Sports", options: ["Tennis Rackets", "Golf Clubs", "Skateboards", "Boxing Gloves"] },
              { name: "Winter Sports Gear", options: ["Skis", "Snowboards", "Ice Skates", "Sleds"] },
              { name: "Protective Gear", options: ["Helmets", "Pads", "Mouthguards", "Shin Guards"] },
            ],
          },
          {
            name: "Bikes & Scooters",
            items: [
              { name: "Bicycles", options: ["Road", "Mountain", "Hybrid", "Electric Bikes"] },
              { name: "Electric Scooters", options: [] },
              { name: "Accessories", options: ["Helmets", "Locks", "Lights", "Pumps"] },
            ],
          },
          { name: "Eco-Friendly", items: ["Recycled Yoga Mats", "Sustainable Apparel", "Solar Camping Gear"] },
        ],
      },
      {
        name: "Toys & Games",
        subcategories: [
          {
            name: "Age Group",
            items: [
              { name: "Babies", options: ["Rattles", "Teethers", "Activity Gyms", "Musical Toys"] },
              { name: "Toddlers", options: ["Building Blocks", "Plush Toys", "Ride-Ons", "Shape Sorters"] },
              { name: "Kids", options: ["Action Figures", "Dolls", "Playsets", "Craft Kits"] },
              { name: "Teens", options: ["Board Games", "Puzzles", "Card Games", "Strategy Games"] },
            ],
          },
          {
            name: "Type",
            items: [
              { name: "Educational", options: ["Science Kits", "Learning Tablets", "STEM Toys", "Language Games"] },
              { name: "Outdoor", options: ["Trampolines", "Kites", "Water Guns", "Sports Sets"] },
              { name: "Electronic", options: ["Remote-Control Cars", "Drones", "Robots", "Coding Toys"] },
            ],
          },
          { name: "Characters", items: ["Disney", "Marvel", "LEGO Themes", "Harry Potter", "Pokémon"] },
          { name: "Eco-Friendly", items: ["Wooden Toys", "Recycled Plastic Playsets", "Organic Plush Toys"] },
        ],
      },
      {
        name: "Jewelry & Accessories",
        subcategories: [
          {
            name: "Jewelry",
            items: [
              { name: "Necklaces", options: ["Pendants", "Chains"] },
              { name: "Earrings", options: ["Studs", "Hoops"] },
              { name: "Rings", options: ["Engagement", "Fashion"] },
              { name: "Bracelets", options: ["Bangles", "Cuffs"] },
              { name: "Sets", options: [] },
              { name: "Fine Jewelry", options: ["Gold", "Silver", "Gemstones"] },
            ],
          },
          { name: "Watches", items: ["Smartwatches", "Analog Watches", "Sports Watches", "Luxury Watches"] },
          { name: "Accessories", items: ["Sunglasses", "Wallets", "Belts", "Bags", "Hair Accessories", "Keychains"] },
          { name: "Eco-Friendly", items: ["Recycled Metal Jewelry", "Sustainable Leather Bags", "Bamboo Sunglasses"] },
        ],
      },
      {
        name: "Food & Grocery",
        subcategories: [
          {
            name: "Pantry",
            items: [
              { name: "Snacks", options: ["Chips", "Nuts", "Candy", "Granola Bars"] },
              { name: "Canned Goods", options: ["Soups", "Vegetables", "Fruits", "Beans"] },
              { name: "Spices & Seasonings", options: ["Salt", "Pepper", "Herbs", "Spice Blends"] },
              { name: "Pasta & Grains", options: ["Rice", "Pasta", "Quinoa", "Oats"] },
            ],
          },
          { name: "Beverages", items: ["Coffee & Tea", "Soft Drinks", "Juices", "Energy Drinks", "Water"] },
          { name: "Alcoholic Beverages", items: ["Wine", "Beer", "Spirits", "Cocktail Mixers"] },
          {
            name: "Fresh",
            items: [
              { name: "Fruits & Vegetables", options: ["Organic", "Seasonal"] },
              { name: "Meat & Seafood", options: ["Beef", "Chicken", "Fish"] },
              { name: "Dairy", options: ["Milk", "Cheese", "Yogurt", "Butter"] },
              { name: "Eggs", options: ["Organic", "Free-Range"] },
            ],
          },
          { name: "Bakery", items: ["Bread", "Cakes & Pastries", "Cookies", "Donuts", "Bagels"] },
          { name: "Frozen", items: ["Ice Cream", "Meals", "Pizza", "Vegetables"] },
          { name: "Prepared Meals", items: ["Ready-to-Eat Salads", "Meal Kits", "Pre-Cooked Entrees", "Sushi"] },
          { name: "Eco-Friendly", items: ["Organic Snacks", "Sustainable Packaging Meals", "Fair Trade Coffee"] },
        ],
      },
      {
        name: "Automotive",
        subcategories: [
          { name: "Parts", items: ["Tires", "Batteries", "Brakes", "Filters", "Spark Plugs"] },
          { name: "Accessories", items: ["Car Mats", "Seat Covers", "Dash Cams", "Car Organizers", "Sun Shades"] },
          { name: "Tools", items: ["Wrenches", "Jacks", "Diagnostic Tools", "Tire Inflators", "Tool Kits"] },
          { name: "Car Care", items: ["Waxes", "Cleaners", "Polishes", "Detailing Kits"] },
          { name: "Car Electronics", items: ["GPS Units", "Car Stereos", "Backup Cameras", "Bluetooth Adapters"] },
          { name: "Fluids", items: ["Motor Oil", "Coolant", "Brake Fluid", "Transmission Fluid"] },
          { name: "Eco-Friendly", items: ["Biodegradable Cleaners", "Recycled Rubber Mats", "Eco-Friendly Tires"] },
        ],
      },
      {
        name: "Books, Movies & Music",
        subcategories: [
          {
            name: "Books",
            items: [
              { name: "Fiction", options: ["Novels", "Sci-Fi", "Fantasy", "Mystery"] },
              { name: "Non-Fiction", options: ["Biographies", "Self-Help", "Cookbooks", "History"] },
              { name: "Kids’ Books", options: ["Picture Books", "Chapter Books", "Educational"] },
              { name: "Textbooks", options: ["School", "College", "Professional"] },
            ],
          },
          { name: "Movies & TV", items: ["DVDs/Blu-rays", "Digital Downloads", "Box Sets", "4K UHD"] },
          {
            name: "Music",
            items: [
              { name: "Vinyl Records", options: [] },
              { name: "CDs", options: [] },
              { name: "Instruments", options: ["Guitars", "Keyboards", "Drums", "Violins"] },
              { name: "Accessories", options: ["Strings", "Picks", "Stands"] },
            ],
          },
          { name: "Eco-Friendly", items: ["Recycled Paper Books", "Sustainable Vinyl", "Eco-Friendly Instrument Cases"] },
        ],
      },
      {
        name: "Pets",
        subcategories: [
          {
            name: "Pet Type",
            items: [
              { name: "Dogs", options: ["Food", "Collars", "Leashes", "Beds"] },
              { name: "Cats", options: ["Litter", "Toys", "Beds", "Scratching Posts"] },
              { name: "Birds", options: ["Cages", "Feed", "Perches", "Toys"] },
              { name: "Fish", options: ["Tanks", "Filters", "Aquarium Decor", "Food"] },
              { name: "Small Animals", options: ["Cages", "Food", "Bedding", "Wheels"] },
            ],
          },
          { name: "Supplies", items: ["Food", "Grooming", "Toys", "Health Products", "Training Aids"] },
          { name: "Eco-Friendly", items: ["Organic Pet Food", "Recycled Toys", "Biodegradable Litter"] },
        ],
      },
      {
        name: "Health & Wellness",
        subcategories: [
          { name: "Supplements", items: ["Vitamins", "Protein Powders", "Herbal Remedies", "Probiotics", "Collagen"] },
          {
            name: "Medical",
            items: [
              { name: "First Aid", options: ["Bandages", "Thermometers", "Antiseptics", "First Aid Kits"] },
              { name: "Mobility", options: ["Walkers", "Crutches", "Wheelchairs", "Canes"] },
              { name: "Monitoring", options: ["Blood Pressure Monitors", "Glucose Meters", "Pulse Oximeters"] },
            ],
          },
          { name: "Wellness", items: ["Aromatherapy", "Massage Tools", "Meditation Aids", "Sleep Aids"] },
          { name: "Eco-Friendly", items: ["Natural Supplements", "Reusable Wellness Tools", "Organic Essential Oils"] },
        ],
      },
      {
        name: "Office Products",
        subcategories: [
          { name: "Office Supplies", items: ["Pens", "Notebooks", "Paper", "Staplers", "Sticky Notes"] },
          { name: "Office Electronics", items: ["Printers", "Scanners", "Calculators", "Shredders"] },
          { name: "Office Furniture", items: ["Desks", "Chairs", "File Cabinets", "Standing Desks"] },
          { name: "Storage & Organization", items: ["File Folders", "Binders", "Desk Organizers", "Storage Boxes"] },
          { name: "Eco-Friendly", items: ["Recycled Paper", "Sustainable Desk Accessories", "Bamboo Organizers"] },
        ],
      },
      {
        name: "Patio, Lawn & Garden",
        subcategories: [
          { name: "Patio Furniture", items: ["Chairs", "Tables", "Umbrellas", "Swing Sets"] },
          { name: "Grills & Accessories", items: ["Gas Grills", "Charcoal Grills", "Grill Covers", "Smokers"] },
          { name: "Garden Tools", items: ["Shovels", "Rakes", "Pruners", "Hoes"] },
          { name: "Plants & Seeds", items: ["Flowers", "Vegetables", "Herbs", "Trees"] },
          { name: "Lawn Care", items: ["Mowers", "Trimmers", "Fertilizers", "Sprinklers"] },
          { name: "Eco-Friendly", items: ["Solar-Powered Lights", "Organic Fertilizers", "Recycled Planters"] },
        ],
      },
      {
        name: "Tools & Home Improvement",
        subcategories: [
          { name: "Power Tools", items: ["Drills", "Saws", "Sanders", "Grinders"] },
          { name: "Hand Tools", items: ["Hammers", "Screwdrivers", "Pliers", "Wrenches"] },
          { name: "Home Improvement Supplies", items: ["Paint", "Brushes", "Ladders", "Tiles"] },
          { name: "Hardware", items: ["Nails", "Screws", "Locks", "Hinges"] },
          { name: "Plumbing", items: ["Faucets", "Pipes", "Fittings", "Water Heaters"] },
          { name: "Electrical", items: ["Wires", "Switches", "Bulbs", "Circuit Breakers"] },
          { name: "Safety Equipment", items: ["Hard Hats", "Gloves", "Safety Glasses", "Ear Protection"] },
          { name: "Eco-Friendly", items: ["Low-VOC Paint", "Recycled Tools", "Energy-Efficient Bulbs"] },
        ],
      },
      {
        name: "Baby",
        subcategories: [
          { name: "Baby Clothing", items: ["Onesies", "Pajamas", "Jackets", "Socks"] },
          { name: "Baby Gear", items: ["Strollers", "Car Seats", "High Chairs", "Baby Carriers"] },
          { name: "Feeding", items: ["Bottles", "Pacifiers", "Bibs", "Breast Pumps"] },
          { name: "Diapering", items: ["Diapers", "Wipes", "Changing Mats", "Diaper Bags"] },
          { name: "Toys", items: ["Rattles", "Teethers", "Plush Toys", "Play Mats"] },
          { name: "Nursery", items: ["Cribs", "Bedding", "Monitors", "Rockers"] },
          { name: "Eco-Friendly", items: ["Organic Diapers", "Sustainable Crib Bedding", "Wooden Toys"] },
        ],
      },
      {
        name: "Arts, Crafts & Sewing",
        subcategories: [
          { name: "Art Supplies", items: ["Paints", "Brushes", "Canvases", "Sketchbooks"] },
          { name: "Craft Supplies", items: ["Beads", "Glue", "Paper", "Glitter"] },
          { name: "Sewing", items: ["Fabric", "Threads", "Needles", "Sewing Machines"] },
          { name: "Knitting & Crochet", items: ["Yarn", "Hooks", "Patterns", "Needles"] },
          { name: "Eco-Friendly", items: ["Recycled Paper", "Organic Yarn", "Natural Dyes"] },
        ],
      },
      {
        name: "Travel & Luggage",
        subcategories:
          [
            { name: "Luggage", items: ["Suitcases", "Backpacks", "Duffel Bags", "Carry-Ons"] },
            { name: "Travel Accessories", items: ["Travel Pillows", "Adapters", "Locks", "Packing Cubes"] },
            { name: "Outdoor Travel", items: ["Coolers", "Camping Chairs", "Portable Stoves", "Sleeping Pads"] },
            { name: "Eco-Friendly", items: ["Recycled Luggage", "Solar Chargers", "Biodegradable Toiletries"] },
          ],
      },
      {
        name: "Industrial & Scientific",
        subcategories: [
          { name: "Lab Equipment", items: ["Microscopes", "Beakers", "Pipettes", "Centrifuges"] },
          { name: "Safety Supplies", items: ["Gloves", "Masks", "Goggles", "Hazmat Suits"] },
          { name: "Industrial Tools", items: ["Welders", "Compressors", "Measuring Tools", "Lifts"] },
          { name: "Eco-Friendly", items: ["Energy-Efficient Tools", "Recycled Safety Gear", "Sustainable Lab Consumables"] },
        ],
      },
      {
        name: "Luxury Goods",
        subcategories: [
          { name: "Fashion", items: ["Designer Handbags", "Luxury Watches", "High-End Apparel"] },
          { name: "Home", items: ["Crystal Decor", "Luxury Bedding", "Premium Appliances"] },
          { name: "Jewelry", items: ["Diamond Rings", "Gold Necklaces", "Platinum Sets"] },
        ],
      },
    ];

  // Handlers
  const addImage = () => {
    if (imageInput.trim()) {
      setImages([...images, imageInput.trim()]);
      setImageInput("");
    }
  };

  const removeImage = (index: number) => setImages(images.filter((_, i) => i !== index));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleVariantChange = (index: number, field: keyof IProductVariant, value: string) => {
    const newVariants = [...variants];
    if (field === "additionalPrice" || field === "stock") {
      newVariants[index][field] = parseFloat(value) || 0;
    } else {
      newVariants[index][field] = value;
    }
    setVariants(newVariants);
  };

  const addVariant = () => setVariants([...variants, { name: "", value: "", additionalPrice: 0, stock: 0 }]);
  const removeVariant = (index: number) => setVariants(variants.filter((_, i) => i !== index));

  const handleManufacturerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setManufacturer({ ...manufacturer, [name]: value });
  };


  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag));

  const handleMainCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({
      ...formData,
      category: { main: categoriesArray[e.target.value].name, sub: "", subSub: "" },
    });
  };
  useEffect(() => {
    console.log(formData)
  }, [formData])

  const handleSubCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const findIndex = categoriesArray.findIndex((category) => category.name === formData.category.main);
    const element = categoriesArray[findIndex].subcategories[e.target.value].name
    setFormData({
      ...formData,
      category: { ...formData.category, sub: element, subSub: "" },
    });
  };

  const handleSubSubCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const index: number = Number(e.target.value)
    const mainIndex = categoriesArray.findIndex((category) => category.name === formData.category.main);
    const subIndex = categoriesArray[mainIndex].subcategories.findIndex((category) => category.name === formData.category.sub);

    const element = categoriesArray[mainIndex].subcategories[subIndex].items[index].name
    setFormData({
      ...formData,
      category: { ...formData.category, subSub: element },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.basePrice.trim() ||
      !formData.stock.trim() ||
      !formData.category.main.trim() ||
      !formData.category.sub.trim() ||
      !formData.category.subSub.trim()
    ) {
      alert("Please fill all required fields");
      return;
    }
    if (!manufacturer.name.trim()) {
      alert("Manufacturer name is required");
      return;
    }
    if (variants.some((v) => !v.name.trim() || !v.value.trim())) {
      alert("All variants must have a name and value");
      return;
    }

    const productData: IProduct = {
      ...formData,
      basePrice: parseFloat(formData.basePrice) || 0,
      stock: parseInt(formData.stock, 10) || 0,
      weight: formData.weight ? parseFloat(formData.weight) : undefined,
      variants,
      tags,
      sku: sku || undefined,
      images: images.length > 0 ? images : undefined,
      manufacturer,
    };
    onSubmit(productData);
  };

  const resetForm = () => {
    setFormData({ name: "", description: "", basePrice: "", stock: "", category: { main: "", sub: "", subSub: "" }, isActive: true, weight: "" });
    setVariants([{ name: "Color", value: "Red", additionalPrice: 0, stock: 0 }]);
    setTags([]);
    setSku("");
    setImages([]);
    setManufacturer({ name: "", contactEmail: "", contactPhone: "", website: "", country: "" });
    setImageInput("");
    setTagInput("");
  };

  return (
    <Form
      onSubmit={handleSubmit}
      className="w-full h-full max-w-4xl bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-8 space-y-8 overflow-y-auto"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
          Add New Product
        </h1>
      </div>

      {/* Basic Information */}
      <div className="space-y-6 w-full">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center">
          <FaInfo className="mr-2 text-pink-600" /> Basic Information
        </h2>
        <Input
          isRequired
          name="name"
          placeholder="Product Name *"
          value={formData.name}
          onChange={handleInputChange}
          className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
        />
        <Textarea
          isRequired
          name="description"
          placeholder="Product Description *"
          value={formData.description}
          onChange={handleInputChange}
          className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 min-h-[100px]"
        />
        <div className="grid grid-cols-2 gap-4">
          <Input
            isRequired
            name="basePrice"
            placeholder="Base Price *"
            type="number"
            step="0.01"
            value={formData.basePrice}
            onChange={handleInputChange}
            className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <Input
            isRequired
            name="stock"
            placeholder="Stock *"
            type="number"
            value={formData.stock}
            onChange={handleInputChange}
            className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>
        <Input
          name="sku"
          placeholder="SKU"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
        />
      </div>

      {/* Categories */}
      <div className="space-y-6 w-full">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center">
          <FaBox className="mr-2 text-pink-600" /> Categories
        </h2>
        <div className="flex items-center justify-between gap-8">
          <div className="w-full">
            <label htmlFor="mainCategory" className="text-gray-700 dark:text-gray-300">
              Main Category:
            </label>
            <Select
              isRequired
              placeholder="Select Main Category"
              value={formData.category.main}
              onChange={handleMainCategoryChange}
              className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100"
            >
              {categoriesArray.map((category, index) => (
                <SelectItem key={index} value={category.name}>
                  {category.name}
                </SelectItem>
              ))}
            </Select>
          </div>
          <div className="w-full">
            <label htmlFor="subCategory" className="text-gray-700 dark:text-gray-300">
              Sub Category:
            </label>
            <Select
              isRequired
              placeholder="Select Sub Category"
              value={formData.category.sub}
              onChange={handleSubCategoryChange}
              className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100"
              disabled={!formData.category.main}
            >
              {formData.category.main &&
                categoriesArray
                  .find((cat) => cat.name === formData.category.main)
                  ?.subcategories.map((sub, index) => (
                    <SelectItem key={index} value={sub.name}>
                      {sub.name}
                    </SelectItem>
                  ))}
            </Select>
          </div>
          <div className="w-full">
            <label htmlFor="subSubCategory" className="text-gray-700 dark:text-gray-300">
              Sub Sub Category:
            </label>
            <Select
              isRequired
              placeholder="Select Sub Sub Category"
              value={formData.category.subSub}
              onChange={handleSubSubCategoryChange}
              className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100"
              disabled={!formData.category.sub}
            >
              {formData.category.main &&
                formData.category.sub &&
                categoriesArray
                  .find((cat) => cat.name === formData.category.main)
                  ?.subcategories.find((sub) => sub.name === formData.category.sub)
                  ?.items.map((item, index) => (
                    <SelectItem key={index} value={item.name}>
                      {item.name}
                    </SelectItem>
                  ))}
            </Select>
          </div>
        </div>
      </div>

      {/* Manufacturer */}
      <div className="space-y-6 w-full">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center">
          <FaIndustry className="mr-2 text-pink-600" /> Manufacturer
        </h2>
        <Input
          isRequired
          name="name"
          placeholder="Manufacturer Name *"
          value={manufacturer.name}
          onChange={handleManufacturerChange}
          className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
        />
        <div className="grid grid-cols-2 gap-4">
          <Input
            name="contactEmail"
            placeholder="Email"
            type="email"
            value={manufacturer.contactEmail}
            onChange={handleManufacturerChange}
            className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <Input
            name="contactPhone"
            placeholder="Phone"
            value={manufacturer.contactPhone}
            onChange={handleManufacturerChange}
            className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>
        <Input
          name="website"
          placeholder="Website"
          type="text"
          value={manufacturer.website}
          onChange={handleManufacturerChange}
          className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
        />
        <Input
          name="country"
          placeholder="Country"
          value={manufacturer.country}
          onChange={handleManufacturerChange}
          className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
        />
      </div>

      {/* Tags */}
      <div className="space-y-6 w-full">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center">
          <FaTag className="mr-2 text-pink-600" /> Tags
        </h2>
        <div className="flex gap-3 items-center justify-between">
          <Input
            placeholder="Enter a tag"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <Button
            type="button"
            className="bg-pink-600 hover:bg-pink-700 text-white rounded-full p-2"
            onClick={addTag}
          >
            <FaPlus size={16} />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-pink-100 dark:bg-pink-900/50 px-3 py-1 rounded-full text-sm text-pink-700 dark:text-pink-300 flex items-center"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="ml-2 text-red-500 dark:text-red-400 hover:text-red-600"
                aria-label={`Remove ${tag}`}
              >
                <FaTimes size={12} />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Variants */}
      <div className="space-y-6 w-full">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center">
          <FaPlus className="mr-2 text-pink-600" /> Variants
        </h2>
        {variants.map((variant, index) => (
          <div key={index} className="grid grid-cols-5 gap-4 items-center">
            <Input
              isRequired
              placeholder="Name *"
              value={variant.name}
              onChange={(e) => handleVariantChange(index, "name", e.target.value)}
              className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
            <Input
              isRequired
              placeholder="Value *"
              value={variant.value}
              onChange={(e) => handleVariantChange(index, "value", e.target.value)}
              className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
            <Input
              placeholder="Price"
              type="number"
              step="0.01"
              value={variant.additionalPrice.toString()}
              onChange={(e) => handleVariantChange(index, "additionalPrice", e.target.value)}
              className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
            <Input
              isRequired
              placeholder="Stock *"
              type="number"
              value={variant.stock.toString()}
              onChange={(e) => handleVariantChange(index, "stock", e.target.value)}
              className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
            <Button
              type="button"
              className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-500 p-2"
              onClick={() => removeVariant(index)}
            >
              <FaTrash size={18} />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-lg py-3 font-medium"
          onClick={addVariant}
        >
          <FaPlus className="mr-2" /> Add Variant
        </Button>
      </div>

      {/* Images */}
      <div className="space-y-6 w-full">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center">
          <FaImage className="mr-2 text-pink-600" /> Product Images
        </h2>
        <div className="flex w-full items-center justify-between gap-3">
          <Input
            placeholder="Enter image URL"
            value={imageInput}
            onChange={(e) => setImageInput(e.target.value)}
            className="w-full py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <Button
            type="button"
            className="bg-pink-600 hover:bg-pink-700 text-white rounded-full p-2"
            onClick={addImage}
          >
            <FaPlus size={16} />
          </Button>
        </div>
        <div className="flex flex-wrap gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative group">
              <img
                src={image}
                alt={`Product image ${index + 1}`}
                className="w-28 h-28 object-cover rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm"
                onError={(e) => (e.currentTarget.src = "/placeholder-image.png")} // Replace with a valid local or hosted fallback image
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label={`Remove image ${index + 1}`}
              >
                <FaTimes size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Status */}
      <Checkbox
        name="isActive"
        checked={formData.isActive}
        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
        className="text-gray-900 dark:text-gray-100 text-lg"
      >
        Is this product ready to be featured?
      </Checkbox>

      {/* Controls */}
      <div className="flex justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
        <Button
          type="button"
          className="w-32 bg-gray-500 hover:bg-gray-600 text-white rounded-lg py-3 font-medium"
          onClick={resetForm}
        >
          <FaUndo className="mr-2" /> Reset
        </Button>
        <Button
          type="button"
          className="w-32 bg-red-500 hover:bg-red-600 text-white rounded-lg py-3 font-medium"
          onClick={onCancel}
        >
          <FaTimes className="mr-2" /> Cancel
        </Button>
        <Button
          type="submit"
          className="w-32 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-lg py-3 font-medium"
        >
          <FaSave className="mr-2" /> Submit
        </Button>
      </div>
    </Form>
  );
}
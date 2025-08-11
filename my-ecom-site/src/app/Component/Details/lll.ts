import { IAdmin } from "@/models/admin.model";
import mongoose from "mongoose";

export const dummyProducts: any = [
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Wireless Bluetooth Headphones",
        description: "High-quality over-ear headphones with noise cancellation and 20-hour battery life.",
        basePrice: 89.99,
        variants: [new mongoose.Types.ObjectId(), new mongoose.Types.ObjectId()], // Two variants (e.g., Black, White)
        stock: 150,
        category: new mongoose.Types.ObjectId(),
        manufacturer: new mongoose.Types.ObjectId(),
        images: [
            "https://example.com/headphones-black.jpg",
            "https://example.com/headphones-side.jpg",
        ],
        isActive: true,
        visibility: "public",
        sku: "WIR-1711023456789",
        tags: ["electronics", "audio", "wireless"],
        weight: 250, // grams
        dimensions: { length: 18, width: 16, height: 8 },
        createdBy: new mongoose.Types.ObjectId(),
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Organic Cotton T-Shirt",
        description: "Soft, eco-friendly T-shirt made from 100% organic cotton.",
        basePrice: 19.99,
        variants: [new mongoose.Types.ObjectId()], // One variant (e.g., Medium)
        stock: 300,
        category: new mongoose.Types.ObjectId(),
        manufacturer: new mongoose.Types.ObjectId(),
        images: ["https://example.com/tshirt-white.jpg"],
        isActive: true,
        visibility: "public",
        tags: ["clothing", "organic", "casual"],
        weight: 150,
        dimensions: { length: 70, width: 50, height: 1 },
        createdBy: new mongoose.Types.ObjectId(),
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Smart LED Bulb",
        description: "Wi-Fi enabled LED bulb with color-changing features, compatible with Alexa.",
        basePrice: 24.99,
        variants: [],
        stock: 80,
        category: new mongoose.Types.ObjectId(),
        manufacturer: new mongoose.Types.ObjectId(),
        images: ["https://example.com/led-bulb.jpg"],
        isActive: true,
        visibility: "public",
        sku: "SMA-1711023456790",
        tags: ["smart-home", "lighting", "electronics"],
        weight: 100,
        createdBy: new mongoose.Types.ObjectId(),
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Stainless Steel Water Bottle",
        description: "Durable 750ml water bottle with double-wall insulation.",
        basePrice: 15.49,
        variants: [new mongoose.Types.ObjectId()], // One variant (e.g., Silver)
        stock: 200,
        category: new mongoose.Types.ObjectId(),
        manufacturer: new mongoose.Types.ObjectId(),
        images: ["https://example.com/water-bottle.jpg"],
        isActive: true,
        visibility: "public",
        tags: ["accessories", "eco-friendly", "hydration"],
        weight: 400,
        dimensions: { length: 25, width: 7, height: 7 },
        createdBy: new mongoose.Types.ObjectId(),
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Gaming Mouse",
        description: "Ergonomic mouse with customizable RGB lighting and 12,000 DPI.",
        basePrice: 49.99,
        variants: [],
        stock: 50,
        category: new mongoose.Types.ObjectId(),
        manufacturer: new mongoose.Types.ObjectId(),
        images: [
            "https://example.com/gaming-mouse.jpg",
            "https://example.com/mouse-top.jpg",
        ],
        isActive: true,
        visibility: "private", // Not publicly listed
        sku: "GAM-1711023456791",
        tags: ["gaming", "electronics", "peripherals"],
        weight: 120,
        dimensions: { length: 12, width: 6, height: 4 },
        createdBy: new mongoose.Types.ObjectId(),
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Ceramic Coffee Mug",
        description: "Handcrafted 12oz mug with a minimalist design.",
        basePrice: 12.99,
        variants: [new mongoose.Types.ObjectId()], // One variant (e.g., Blue)
        stock: 0, // Out of stock
        category: new mongoose.Types.ObjectId(),
        manufacturer: new mongoose.Types.ObjectId(),
        images: ["https://example.com/coffee-mug.jpg"],
        isActive: false, // Inactive due to no stock
        visibility: "archived",
        tags: ["kitchen", "ceramic", "drinkware"],
        weight: 350,
        dimensions: { length: 10, width: 8, height: 9 },
        createdBy: new mongoose.Types.ObjectId(),
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Leather Laptop Bag",
        description: "Premium leather bag for 15-inch laptops with multiple compartments.",
        basePrice: 129.99,
        variants: [new mongoose.Types.ObjectId()], // One variant (e.g., Brown)
        stock: 25,
        category: new mongoose.Types.ObjectId(),
        manufacturer: new mongoose.Types.ObjectId(),
        images: [
            "https://example.com/laptop-bag-front.jpg",
            "https://example.com/laptop-bag-side.jpg",
        ],
        isActive: true,
        visibility: "public",
        sku: "LEA-1711023456792",
        tags: ["bags", "leather", "tech"],
        weight: 900,
        dimensions: { length: 40, width: 30, height: 10 },
        createdBy: new mongoose.Types.ObjectId(),
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Yoga Mat",
        description: "Non-slip, eco-friendly yoga mat with 6mm thickness.",
        basePrice: 29.99,
        variants: [],
        stock: 100,
        category: new mongoose.Types.ObjectId(),
        manufacturer: new mongoose.Types.ObjectId(),
        images: ["https://example.com/yoga-mat.jpg"],
        isActive: true,
        visibility: "public",
        tags: ["fitness", "yoga", "eco-friendly"],
        weight: 1200,
        dimensions: { length: 180, width: 60, height: 0.6 },
        createdBy: new mongoose.Types.ObjectId(),
    },
];

export const dummyWarehouses: any = [
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Northwest Distribution Center",
        warehouseId: "WH-NW-001",
        headRegion: { name: "Northwest", code: "NW" },
        districts: ["Seattle", "Portland", "Tacoma"],
        manager: { id: new mongoose.Types.ObjectId(), name: "John Doe", role: "Warehouse Manager" },
        inventory: null,
        securityGuards: [
            { id: new mongoose.Types.ObjectId(), name: "Mike Smith", role: "Security" },
            { id: new mongoose.Types.ObjectId(), name: "Sara Lee", role: "Security" },
        ],
        deliveryDrivers: [
            { id: new mongoose.Types.ObjectId(), name: "Tom Brown", role: "Driver" },
        ],
        address: {
            street: "123 Industrial Way",
            city: "Seattle",
            state: "WA",
            postalCode: "98101",
            country: "USA",
        },
        inventories: [
            {
                name: "Headphones Stock",
                productId: new mongoose.Types.ObjectId(),
                warehouseId: new mongoose.Types.ObjectId(),
                quantity: 150,
                reservedQuantity: 20,
                location: { rowNumber: 5, columnNumber: 3, rackNumber: 2 },
                batchNumber: "BATCH-HP-001",
                lastUpdated: new Date(),
                status: "available",
            },
        ],
        staffs: [
            { id: new mongoose.Types.ObjectId(), name: "Alice Green", role: "Inventory Clerk" },
        ],
        coOrdinates: { latitude: 47.6062, longitude: -122.3321 },
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Southwest Hub",
        warehouseId: "WH-SW-002",
        headRegion: { name: "Southwest", code: "SW" },
        districts: ["Phoenix", "Tucson"],
        manager: { id: new mongoose.Types.ObjectId(), name: "Maria Lopez", role: "Warehouse Manager" },
        inventory: null,
        securityGuards: [
            { id: new mongoose.Types.ObjectId(), name: "Carlos Ruiz", role: "Security" },
        ],
        deliveryDrivers: [
            { id: new mongoose.Types.ObjectId(), name: "Jake Miller", role: "Driver" },
            { id: new mongoose.Types.ObjectId(), name: "Emma Davis", role: "Driver" },
        ],
        address: {
            street: "456 Desert Rd",
            city: "Phoenix",
            state: "AZ",
            postalCode: "85001",
            country: "USA",
        },
        inventories: [],
        staffs: [
            { id: new mongoose.Types.ObjectId(), name: "Liam Carter", role: "Forklift Operator" },
        ],
        coOrdinates: { latitude: 33.4484, longitude: -112.0740 },
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Midwest Storage Facility",
        warehouseId: "WH-MW-003",
        headRegion: { name: "Midwest", code: "MW" },
        districts: ["Chicago", "Milwaukee"],
        manager: { id: new mongoose.Types.ObjectId(), name: "Robert Kim", role: "Warehouse Manager" },
        inventory: null,
        securityGuards: [
            { id: new mongoose.Types.ObjectId(), name: "Nina Patel", role: "Security" },
        ],
        deliveryDrivers: [],
        address: {
            street: "789 Warehouse Lane",
            city: "Chicago",
            state: "IL",
            postalCode: "60601",
            country: "USA",
        },
        inventories: [
            {
                name: "T-Shirt Stock",
                productId: new mongoose.Types.ObjectId(),
                warehouseId: new mongoose.Types.ObjectId(),
                quantity: 300,
                reservedQuantity: 50,
                location: { rowNumber: 2, columnNumber: 1, rackNumber: 4 },
                batchNumber: "BATCH-TS-002",
                lastUpdated: new Date(),
                status: "available",
            },
        ],
        staffs: [
            { id: new mongoose.Types.ObjectId(), name: "Olivia White", role: "Inventory Clerk" },
            { id: new mongoose.Types.ObjectId(), name: "Ethan Black", role: "Loader" },
        ],
        coOrdinates: { latitude: 41.8781, longitude: -87.6298 },
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "East Coast Depot",
        warehouseId: "WH-EC-004",
        headRegion: { name: "East Coast", code: "EC" },
        districts: ["New York", "Boston"],
        manager: { id: new mongoose.Types.ObjectId(), name: "Emily Chen", role: "Warehouse Manager" },
        inventory: null,
        securityGuards: [],
        deliveryDrivers: [
            { id: new mongoose.Types.ObjectId(), name: "Lucas Gray", role: "Driver" },
        ],
        address: {
            street: "101 Logistics Ave",
            city: "New York",
            state: "NY",
            postalCode: "10001",
            country: "USA",
        },
        inventories: [],
        staffs: [
            { id: new mongoose.Types.ObjectId(), name: "Sophia Adams", role: "Supervisor" },
        ],
        coOrdinates: { latitude: 40.7128, longitude: -74.0060 },
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Southern Warehouse",
        warehouseId: "WH-S-005",
        headRegion: { name: "South", code: "S" },
        districts: ["Atlanta", "Charlotte"],
        manager: { id: new mongoose.Types.ObjectId(), name: "David Lee", role: "Warehouse Manager" },
        inventory: null,
        securityGuards: [
            { id: new mongoose.Types.ObjectId(), name: "James Ford", role: "Security" },
        ],
        deliveryDrivers: [
            { id: new mongoose.Types.ObjectId(), name: "Ava Turner", role: "Driver" },
        ],
        address: {
            street: "321 Southern Dr",
            city: "Atlanta",
            state: "GA",
            postalCode: "30301",
            country: "USA",
        },
        inventories: [
            {
                name: "Yoga Mat Stock",
                productId: new mongoose.Types.ObjectId(),
                warehouseId: new mongoose.Types.ObjectId(),
                quantity: 100,
                reservedQuantity: 10,
                location: { rowNumber: 3, columnNumber: 2, rackNumber: 1 },
                batchNumber: "BATCH-YM-003",
                lastUpdated: new Date(),
                status: "available",
            },
        ],
        staffs: [],
        coOrdinates: { latitude: 33.7490, longitude: -84.3880 },
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Texas Distribution Hub",
        warehouseId: "WH-TX-006",
        headRegion: { name: "Texas", code: "TX" },
        districts: ["Houston", "Austin"],
        manager: { id: new mongoose.Types.ObjectId(), name: "Priya Sharma", role: "Warehouse Manager" },
        inventory: null,
        securityGuards: [
            { id: new mongoose.Types.ObjectId(), name: "Omar Khan", role: "Security" },
            { id: new mongoose.Types.ObjectId(), name: "Lily Evans", role: "Security" },
        ],
        deliveryDrivers: [],
        address: {
            street: "654 Lone Star Rd",
            city: "Houston",
            state: "TX",
            postalCode: "77001",
            country: "USA",
        },
        inventories: [],
        staffs: [
            { id: new mongoose.Types.ObjectId(), name: "Noah Hill", role: "Forklift Operator" },
        ],
        coOrdinates: { latitude: 29.7604, longitude: -95.3698 },
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "California Central Warehouse",
        warehouseId: "WH-CA-007",
        headRegion: { name: "California", code: "CA" },
        districts: ["Los Angeles", "San Diego"],
        manager: { id: new mongoose.Types.ObjectId(), name: "Sophie Nguyen", role: "Warehouse Manager" },
        inventory: null,
        securityGuards: [],
        deliveryDrivers: [
            { id: new mongoose.Types.ObjectId(), name: "Ryan Patel", role: "Driver" },
            { id: new mongoose.Types.ObjectId(), name: "Zoe Clark", role: "Driver" },
        ],
        address: {
            street: "987 Pacific Blvd",
            city: "Los Angeles",
            state: "CA",
            postalCode: "90001",
            country: "USA",
        },
        inventories: [
            {
                name: "Laptop Bag Stock",
                productId: new mongoose.Types.ObjectId(),
                warehouseId: new mongoose.Types.ObjectId(),
                quantity: 25,
                reservedQuantity: 5,
                location: { rowNumber: 1, columnNumber: 4, rackNumber: 3 },
                batchNumber: "BATCH-LB-004",
                lastUpdated: new Date(),
                status: "low-stock",
            },
        ],
        staffs: [
            { id: new mongoose.Types.ObjectId(), name: "Mia Brooks", role: "Inventory Clerk" },
        ],
        coOrdinates: { latitude: 34.0522, longitude: -118.2437 },
    },
    {
        _id: new mongoose.Types.ObjectId(),
        name: "Florida Regional Depot",
        warehouseId: "WH-FL-008",
        headRegion: { name: "Florida", code: "FL" },
        districts: ["Miami", "Orlando"],
        manager: { id: new mongoose.Types.ObjectId(), name: "Carlos Gomez", role: "Warehouse Manager" },
        inventory: null,
        securityGuards: [
            { id: new mongoose.Types.ObjectId(), name: "Elena Ortiz", role: "Security" },
        ],
        deliveryDrivers: [
            { id: new mongoose.Types.ObjectId(), name: "Mason Reed", role: "Driver" },
        ],
        address: {
            street: "147 Sunshine St",
            city: "Miami",
            state: "FL",
            postalCode: "33101",
            country: "USA",
        },
        inventories: [],
        staffs: [
            { id: new mongoose.Types.ObjectId(), name: "Isabella Diaz", role: "Supervisor" },
            { id: new mongoose.Types.ObjectId(), name: "Henry Cole", role: "Loader" },
        ],
        coOrdinates: { latitude: 25.7617, longitude: -80.1918 },
    },
];

export const dummyPersons: any = [
    {
        _id: "507f1f77bcf86cd799439011", // Valid Mongoose ObjectId
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        phone: "+1-555-123-4567",
        address: {
            street: "123 Maple Street",
            city: "Springfield",
            state: "IL",
            country: "USA",
            postalCode: "62701",
        },
        nationality: "American",
        dateOfBirth: new Date("1985-03-15"),
        nationalDocuments: [
            {
                documentType: "Passport",
                documentNumber: "A12345678",
                name: "John Doe",
                documentFileUrl: ["https://example.com/passport/john_doe.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/john_doe.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/johndoe",
            twitter: "@johndoe85",
            instagram: "@johndoe",
            linkedin: "linkedin.com/in/johndoe",
            reddit: "u/johndoe",
            tiktok: "@johndoe123",
        },
    },
    {
        _id: "507f191e810c19729de860ea", // Valid Mongoose ObjectId
        firstName: "Emma",
        lastName: "Smith",
        email: "emma.smith@example.co.uk",
        phone: "+44-20-7946-0958",
        address: {
            street: "45 Baker Street",
            city: "London",
            state: "",
            country: "UK",
            postalCode: "W1U 6HE",
        },
        nationality: "British",
        dateOfBirth: new Date("1990-07-22"),
        nationalDocuments: [
            {
                documentType: "Driver’s License",
                documentNumber: "SMITH901234",
                name: "Emma Smith",
                documentFileUrl: ["https://example.com/license/emma_smith.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/emma_smith.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/emmasmith90",
            twitter: "@emmasmith",
            instagram: "@emma.smith90",
            linkedin: "linkedin.com/in/emmasmith",
            reddit: "u/emmasmith90",
            tiktok: "@emmatiktok",
        },
    },
    {
        _id: "507f1f77bcf86cd799439012", // Valid Mongoose ObjectId
        firstName: "Carlos",
        lastName: "Rodriguez",
        email: "carlos.rodriguez@example.es",
        phone: "+34-912-345-678",
        address: {
            street: "Calle Mayor 12",
            city: "Madrid",
            state: "",
            country: "Spain",
            postalCode: "28013",
        },
        nationality: "Spanish",
        dateOfBirth: new Date("1988-11-30"),
        nationalDocuments: [
            {
                documentType: "ID Card",
                documentNumber: "12345678Z",
                name: "Carlos Rodriguez",
                documentFileUrl: ["https://example.com/id/carlos_rodriguez.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/carlos_rodriguez.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/carlosrodriguez",
            twitter: "@carlosr88",
            instagram: "@carlos.rodriguez",
            linkedin: "linkedin.com/in/carlosrodriguez",
            reddit: "u/carlosr",
            tiktok: "@carlosrdz",
        },
    },
    {
        _id: "507f191e810c19729de860eb", // Valid Mongoose ObjectId
        firstName: "Aisha",
        lastName: "Khan",
        email: "aisha.khan@example.in",
        phone: "+91-98765-43210",
        address: {
            street: "14 MG Road",
            city: "Mumbai",
            state: "Maharashtra",
            country: "India",
            postalCode: "400001",
        },
        nationality: "Indian",
        dateOfBirth: new Date("1995-02-10"),
        nationalDocuments: [
            {
                documentType: "Aadhaar",
                documentNumber: "1234-5678-9012",
                name: "Aisha Khan",
                documentFileUrl: ["https://example.com/aadhaar/aisha_khan.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/aisha_khan.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/aishakhan",
            twitter: "@aishak95",
            instagram: "@aisha.khan",
            linkedin: "linkedin.com/in/aishakhan",
            reddit: "u/aishakhan",
            tiktok: "@aishak95",
        },
    },
    {
        _id: "507f1f77bcf86cd799439013", // Valid Mongoose ObjectId
        firstName: "Sophie",
        lastName: "Dubois",
        email: "sophie.dubois@example.fr",
        phone: "+33-1-2345-6789",
        address: {
            street: "22 Rue de Rivoli",
            city: "Paris",
            state: "",
            country: "France",
            postalCode: "75004",
        },
        nationality: "French",
        dateOfBirth: new Date("1982-09-05"),
        nationalDocuments: [
            {
                documentType: "Carte Nationale",
                documentNumber: "FR123456789",
                name: "Sophie Dubois",
                documentFileUrl: ["https://example.com/id/sophie_dubois.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/sophie_dubois.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/sophiedubois",
            twitter: "@sophied82",
            Ascending: true,
            instagram: "@sophie.dubois",
            linkedin: "linkedin.com/in/sophiedubois",
            reddit: "u/sophied",
            tiktok: "@sophiedubois",
        },
    },
    {
        _id: "507f191e810c19729de860ec", // Valid Mongoose ObjectId
        firstName: "Hiroshi",
        lastName: "Tanaka",
        email: "hiroshi.tanaka@example.jp",
        phone: "+81-3-1234-5678",
        address: {
            street: "3-12-5 Shibuya",
            city: "Tokyo",
            state: "",
            country: "Japan",
            postalCode: "150-0002",
        },
        nationality: "Japanese",
        dateOfBirth: new Date("1993-12-25"),
        nationalDocuments: [
            {
                documentType: "Passport",
                documentNumber: "TJ1234567",
                name: "Hiroshi Tanaka",
                documentFileUrl: ["https://example.com/passport/hiroshi_tanaka.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/hiroshi_tanaka.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/hiroshitanaka",
            twitter: "@hiroshi_t",
            instagram: "@hiroshi.tanaka",
            linkedin: "linkedin.com/in/hiroshitanaka",
            reddit: "u/hiroshit",
            tiktok: "@hiroshi93",
        },
    },
    {
        _id: "507f1f77bcf86cd799439014", // Valid Mongoose ObjectId
        firstName: "Maria",
        lastName: "Silva",
        email: "maria.silva@example.br",
        phone: "+55-11-98765-4321",
        address: {
            street: "Avenida Paulista 1000",
            city: "São Paulo",
            state: "SP",
            country: "Brazil",
            postalCode: "01311-000",
        },
        nationality: "Brazilian",
        dateOfBirth: new Date("1987-06-18"),
        nationalDocuments: [
            {
                documentType: "CPF",
                documentNumber: "123.456.789-00",
                name: "Maria Silva",
                documentFileUrl: ["https://example.com/cpf/maria_silva.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/maria_silva.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/mariasilva",
            twitter: "@mariasilva87",
            instagram: "@maria.silva",
            linkedin: "linkedin.com/in/mariasilva",
            reddit: "u/mariasilva",
            tiktok: "@mariasilva87",
        },
    },
    {
        _id: "507f191e810c19729de860ed", // Valid Mongoose ObjectId
        firstName: "Liam",
        lastName: "O’Connor",
        email: "liam.oconnor@example.ie",
        phone: "+353-1-234-5678",
        address: {
            street: "10 Grafton Street",
            city: "Dublin",
            state: "",
            country: "Ireland",
            postalCode: "D02 XY76",
        },
        nationality: "Irish",
        dateOfBirth: new Date("1991-04-12"),
        nationalDocuments: [
            {
                documentType: "Passport",
                documentNumber: "PA1234567",
                name: "Liam O’Connor",
                documentFileUrl: ["https://example.com/passport/liam_oconnor.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/liam_oconnor.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/liamoconnor",
            twitter: "@liamoc91",
            instagram: "@liam.oconnor",
            linkedin: "linkedin.com/in/liamoconnor",
            reddit: "u/liamoc",
            tiktok: "@liamoc91",
        },
    },
    {
        _id: "507f1f77bcf86cd799439015", // Valid Mongoose ObjectId
        firstName: "Zhang",
        lastName: "Wei",
        email: "zhang.wei@example.cn",
        phone: "+86-10-1234-5678",
        address: {
            street: "15 Chaoyang Road",
            city: "Beijing",
            state: "",
            country: "China",
            postalCode: "100020",
        },
        nationality: "Chinese",
        dateOfBirth: new Date("1989-08-08"),
        nationalDocuments: [
            {
                documentType: "ID Card",
                documentNumber: "110108198908081234",
                name: "Zhang Wei",
                documentFileUrl: ["https://example.com/id/zhang_wei.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/zhang_wei.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/zhangwei",
            twitter: "@zhangwei89",
            instagram: "@zhang.wei",
            linkedin: "linkedin.com/in/zhangwei",
            reddit: "u/zhangwei",
            tiktok: "@zhangwei89",
        },
    },
    {
        _id: "507f191e810c19729de860ee", // Valid Mongoose ObjectId
        firstName: "Olivia",
        lastName: "Brown",
        email: "olivia.brown@example.au",
        phone: "+61-2-9876-5432",
        address: {
            street: "25 George Street",
            city: "Sydney",
            state: "NSW",
            country: "Australia",
            postalCode: "2000",
        },
        nationality: "Australian",
        dateOfBirth: new Date("1994-01-20"),
        nationalDocuments: [
            {
                documentType: "Passport",
                documentNumber: "N12345678",
                name: "Olivia Brown",
                documentFileUrl: ["https://example.com/passport/olivia_brown.jpg"],
            },
        ],
        imageUrl: "https://example.com/images/olivia_brown.jpg",
        socialMediaAccountsLink: {
            facebook: "facebook.com/oliviabrown",
            twitter: "@oliviab94",
            instagram: "@olivia.brown",
            linkedin: "linkedin.com/in/oliviabrown",
            reddit: "u/oliviab",
            tiktok: "@oliviabrown94",
        },
    },
];

export const currencies: string[] = [
    "USD", // United States Dollar
    "EUR", // Euro
    "GBP", // British Pound Sterling
    "JPY", // Japanese Yen
    "CAD", // Canadian Dollar
    "AUD", // Australian Dollar
    "CHF", // Swiss Franc
    "CNY", // Chinese Yuan
    "INR", // Indian Rupee
    "BRL", // Brazilian Real
    "RUB", // Russian Ruble
    "MXN", // Mexican Peso
    "ZAR", // South African Rand
    "KRW", // South Korean Won
    "SGD", // Singapore Dollar
    "NZD", // New Zealand Dollar
    "TRY", // Turkish Lira
    "AED", // United Arab Emirates Dirham
    "SAR", // Saudi Riyal
    "HKD", // Hong Kong Dollar
    "NRP", // Nepali Rupess
];
export const dummyAdmin :any = [
    {
        _id: "507f1f77bcf86cd799439011",
        personId: "60a1b2c3d4e5f6a7b8c9d0e1",
        userId: "john.doe",
        password: "admin123",
        adminType: "super_admin",
        lastLogin: "2025-03-20T14:45:00Z"
    },
    {
        _id: "507f191e810c19729de860ea",
        personId: "60a2b3c4d5e6f7a8b9c0d1e2",
        userId: "jane.smith",
        password: "secure456", // Will be hashed by pre-save hook
        adminType: "regional_manager",
        lastLogin: "2025-02-28T16:20:00Z"
    },
    {
        _id: "614c9f7b8f9b2c1d3e7a9b12",
        personId: "60a3b4c5d6e7f8a9b0c1d2e3",
        userId: "michael.brown",
        password: "pass789", // Will be hashed by pre-save hook
        adminType: "warehouse_manager",
        lastLogin: "2025-01-10T11:30:00Z"
    },
    {
        _id: "5f4d3c2b9e7a1f4c8d2b9e01",
        personId: "60a4b5c6d7e8f9a0b1c2d3e4",
        userId: "emily.davis",
        password: "finance101", // Will be hashed by pre-save hook
        adminType: "regional_accountant",
        lastLogin: "2025-03-15T09:10:00Z"
    },
    {
        _id: "5e8b7a9c2d5f4e6b8c1d3f9e",
        personId: "60a5b6c7d8e9f0a1b2c3d4e5",
        userId: "robert.wilson",
        password: "system2023", // Will be hashed by pre-save hook
        adminType: "department_head",
        lastLogin: "2025-04-01T12:00:00Z"
    }
]

export const dummyRegions = [
    {
        "_id": "60b1c2d3e4f5a6b7c8d9e0f1",
        "name": "North America Region",
        "contact": {
            "phone": "+1-555-123-4567",
            "email": "northamerica@company.com"
        },
        "foundDate": "2015-03-10T00:00:00Z",
        "departments": [
            { "_id": "60b2c3d4e5f6a7b8c9d0e2f", "name": "Logistics" },
            { "_id": "60b3c4d5e6f7a8b9c0d1e3g", "name": "Finance" }
        ],
        "address": {
            "street": "123 Main St",
            "city": "New York",
            "state": "NY",
            "country": "USA",
            "postalCode": "10001"
        },
        "registeredPerson": {
            "_id": "60a1b2c3d4e5f6a7b8c9d0e1",
            "name": "John Doe"
        },
        "employeeCount": 150,
        "warehouse": [
            { "_id": "60c3d4e5f6a7b8c9d0e3g", "name": "NY Warehouse 1" },
            { "_id": "60c4d5e6f7a8b9c0d1e4h", "name": "NY Warehouse 2" }
        ],
        "regionalAccountant": {
            "_id": "5f4d3c2b9e7a1f4c8d2b9e01",
            "name": "Emily Davis"
        },
        "deliveryDriver": {
            "_id": "60d5e6f7a8b9c0d1e2f5i",
            "name": "Tom Wilson"
        },
        "employess": [
            "507f1f77bcf86cd799439011", // John Doe (super_admin)
            "5f4d3c2b9e7a1f4c8d2b9e01"  // Emily Davis (regional_accountant)
        ],
        "callCenterAgents": [
            { "_id": "60e6f7a8b9c0d1e2f3g6j", "name": "Sarah Lee" }
        ],
        "auditlog": [
            { "_id": "60f7a8b9c0d1e2f3g4h7k", "action": "Region created", "timestamp": "2015-03-10T10:00:00Z" },
            { "_id": "60f8a9b0c1d2e3f4g5h8l", "action": "Staff updated", "timestamp": "2025-01-15T14:30:00Z" }
        ]
    },
    {
        "_id": "60b2c3d4e5f6a7b8c9d0e2f",
        "name": "Europe Region",
        "contact": {
            "phone": "+44-20-1234-5678",
            "email": "europe@company.com"
        },
        "foundDate": "2018-07-22T00:00:00Z",
        "departments": [
            { "_id": "60b4c5d6e7f8a9b0c1d2e4h", "name": "Operations" }
        ],
        "address": {
            "street": "45 Baker Street",
            "city": "London",
            "state": "England",
            "country": "UK",
            "postalCode": "W1U 7EU"
        },
        "registeredPerson": {
            "_id": "60a2b3c4d5e6f7a8b9c0d1e2",
            "name": "Jane Smith"
        },
        "employeeCount": 80,
        "warehouse": [
            { "_id": "60c5d6e7f8a9b0c1d2e5i", "name": "London Warehouse" }
        ],
        "regionalAccountant": {
            "_id": "5f4d3c2b9e7a1f4c8d2b9e01",
            "name": "Emily Davis"
        },
        "deliveryDriver": {
            "_id": "60d6e7f8a9b0c1d2e3f6j",
            "name": "Mark Evans"
        },
        "employess": [
            "507f191e810c19729de860ea" // Jane Smith (regional_manager)
        ],
        "callCenterAgents": [
            { "_id": "60e7f8a9b0c1d2e3f4g7k", "name": "Emma Brown" }
        ],
        "auditlog": [
            { "_id": "60f9a0b1c2d3e4f5g6h9m", "action": "Region created", "timestamp": "2018-07-22T09:00:00Z" }
        ]
    },
    {
        "_id": "60b3c4d5e6f7a8b9c0d1e3g",
        "name": "Asia Pacific Region",
        "contact": {
            "phone": "+81-3-9876-5432",
            "email": "asiapacific@company.com"
        },
        "foundDate": "2020-01-15T00:00:00Z",
        "departments": [
            { "_id": "60b5c6d7e8f9a0b1c2d3e5i", "name": "Sales" },
            { "_id": "60b6c7d8e9f0a1b2c3d4e6j", "name": "Support" }
        ],
        "address": {
            "street": "7-1 Shibuya",
            "city": "Tokyo",
            "state": "Tokyo",
            "country": "Japan",
            "postalCode": "150-0002"
        },
        "registeredPerson": {
            "_id": "60a3b4c5d6e7f8a9b0c1d2e3",
            "name": "Michael Brown"
        },
        "employeeCount": 200,
        "warehouse": [
            { "_id": "60c6d7e8f9a0b1c2d3e6j", "name": "Tokyo Warehouse" }
        ],
        "regionalAccountant": {
            "_id": "5f4d3c2b9e7a1f4c8d2b9e01",
            "name": "Emily Davis"
        },
        "deliveryDriver": {
            "_id": "60d7e8f9a0b1c2d3e4f7k",
            "name": "Hiro Tanaka"
        },
        "employess": [
            "614c9f7b8f9b2c1d3e7a9b12" // Michael Brown (warehouse_manager)
        ],
        "callCenterAgents": [],
        "auditlog": [
            { "_id": "60f0a1b2c3d4e5f6g7h0n", "action": "Region created", "timestamp": "2020-01-15T08:00:00Z" }
        ]
    },
    {
        "_id": "60b4c5d6e7f8a9b0c1d2e4h",
        "name": "Latin America Region",
        "contact": {
            "phone": "+55-11-2345-6789",
            "email": "latinamerica@company.com"
        },
        "foundDate": "2019-09-01T00:00:00Z",
        "departments": [
            { "_id": "60b7c8d9e0f1a2b3c4d5e7k", "name": "HR" }
        ],
        "address": {
            "street": "Avenida Paulista 1000",
            "city": "São Paulo",
            "state": "SP",
            "country": "Brazil",
            "postalCode": "01310-100"
        },
        "registeredPerson": {
            "_id": "60a4b5c6d7e8f9a0b1c2d3e4",
            "name": "Emily Davis"
        },
        "employeeCount": 120,
        "warehouse": [
            { "_id": "60c7d8e9f0a1b2c3d4e7k", "name": "SP Warehouse" }
        ],
        "regionalAccountant": {
            "_id": "5f4d3c2b9e7a1f4c8d2b9e01",
            "name": "Emily Davis"
        },
        "deliveryDriver": {
            "_id": "60d8e9f0a1b2c3d4e5f8l",
            "name": "Carlos Silva"
        },
        "employess": [
            "5f4d3c2b9e7a1f4c8d2b9e01" // Emily Davis (regional_accountant)
        ],
        "callCenterAgents": [
            { "_id": "60e8f9a0b1c2d3e4f5g8l", "name": "Ana Costa" }
        ],
        "auditlog": [
            { "_id": "60f1a2b3c4d5e6f7g8h1o", "action": "Region created", "timestamp": "2019-09-01T11:00:00Z" }
        ]
    },
    {
        "_id": "60b5c6d7e8f9a0b1c2d3e5i",
        "name": "Middle East Region",
        "contact": {
            "phone": "+971-4-567-8901",
            "email": "middleeast@company.com"
        },
        "foundDate": "2021-11-30T00:00:00Z",
        "departments": [
            { "_id": "60b8c9d0e1f2a3b4c5d6e8l", "name": "IT" },
            { "_id": "60b9c0d1e2f3a4b5c6d7e9m", "name": "Security" }
        ],
        "address": {
            "street": "Sheikh Zayed Road 50",
            "city": "Dubai",
            "state": "Dubai",
            "country": "UAE",
            "postalCode": "PO Box 12345"
        },
        "registeredPerson": {
            "_id": "60a5b6c7d8e9f0a1b2c3d4e5",
            "name": "Robert Wilson"
        },
        "employeeCount": 90,
        "warehouse": [
            { "_id": "60c8d9e0f1a2b3c4d5e8l", "name": "Dubai Warehouse" }
        ],
        "regionalAccountant": {
            "_id": "5f4d3c2b9e7a1f4c8d2b9e01",
            "name": "Emily Davis"
        },
        "deliveryDriver": {
            "_id": "60d9e0f1a2b3c4d5e6f9m",
            "name": "Ahmed Khan"
        },
        "employess": [
            "5e8b7a9c2d5f4e6b8c1d3f9e" // Robert Wilson (department_head)
        ],
        "callCenterAgents": [],
        "auditlog": [
            { "_id": "60f2a3b4c5d6e7f8g9h2p", "action": "Region created", "timestamp": "2021-11-30T13:00:00Z" },
            { "_id": "60f3a4b5c6d7e8f9g0h3q", "action": "Warehouse added", "timestamp": "2024-06-15T09:30:00Z" }
        ]
    }
]
// Bavaria Parts — demo catalog data
// Icons: Twemoji (CC-BY 4.0) via jsDelivr CDN.
const BRANDS = ["BMW", "Mercedes-Benz", "Audi", "Volkswagen", "Porsche"];

const CATEGORIES = [
  { id:"engine",       name:"Engine",       icon:"1f527" },
  { id:"brakes",       name:"Brakes",       icon:"1f6de" },
  { id:"suspension",   name:"Suspension",   icon:"1f529" },
  { id:"filters",      name:"Filters",      icon:"1f4a8" },
  { id:"electrical",   name:"Electrical",   icon:"26a1"  },
  { id:"transmission", name:"Transmission", icon:"2699"  },
  { id:"cooling",      name:"Cooling",      icon:"2744"  },
  { id:"body",         name:"Body & Lights",icon:"1f697" }
];

// icon = twemoji codepoint, stock 0 = out of stock
const PRODUCTS = [
  // Engine (9)
  { name:"Iridium Spark Plugs (set of 4)", brand:"BMW", cat:"engine", part:"BP-1001", price:1850, stock:14, icon:"26a1", oem:"OEM 12120037663" },
  { name:"Ignition Coil", brand:"Mercedes-Benz", cat:"engine", part:"BP-1002", price:2100, stock:9, icon:"1f50c", oem:"OEM A0001502780" },
  { name:"Timing Belt Kit with Water Pump", brand:"Volkswagen", cat:"engine", part:"BP-1003", price:6400, stock:6, icon:"2699", oem:"OEM 06K109158B" },
  { name:"Engine Oil Pump", brand:"Audi", cat:"engine", part:"BP-1004", price:5900, stock:4, icon:"1f6e2", oem:"OEM 06L115105C" },
  { name:"Turbocharger", brand:"BMW", cat:"engine", part:"BP-1005", price:28500, stock:2, icon:"1f4a8", oem:"OEM 11657649291" },
  { name:"Engine Mount (right)", brand:"Mercedes-Benz", cat:"engine", part:"BP-1006", price:3400, stock:11, icon:"1f529", oem:"OEM A2042400617" },
  { name:"Camshaft Position Sensor", brand:"Audi", cat:"engine", part:"BP-1007", price:950, stock:22, icon:"1f4a1", oem:"OEM 06L905163B" },
  { name:"Valve Cover Gasket", brand:"Porsche", cat:"engine", part:"BP-1008", price:2750, stock:7, icon:"1f9f0", oem:"OEM 94810593600" },
  { name:"Serpentine Belt", brand:"Volkswagen", cat:"engine", part:"BP-1009", price:820, stock:30, icon:"26d3", oem:"OEM 06L903137A" },
  // Brakes (7)
  { name:"Ceramic Brake Pads (front, set)", brand:"BMW", cat:"brakes", part:"BP-2001", price:2650, stock:18, icon:"1f6de", oem:"OEM 34106888457" },
  { name:"Ventilated Brake Disc (front)", brand:"Mercedes-Benz", cat:"brakes", part:"BP-2002", price:1980, stock:15, icon:"1f6de", oem:"OEM A0004212312" },
  { name:"Brake Caliper (rear left)", brand:"Audi", cat:"brakes", part:"BP-2003", price:7200, stock:3, icon:"1f6e0", oem:"OEM 8V0615423A" },
  { name:"Brake Fluid DOT4 (1L)", brand:"Volkswagen", cat:"brakes", part:"BP-2004", price:420, stock:40, icon:"1f4a7", oem:"OEM G 052 130 A2" },
  { name:"ABS Wheel Speed Sensor", brand:"Porsche", cat:"brakes", part:"BP-2005", price:1650, stock:8, icon:"26a1", oem:"OEM 95860640500" },
  { name:"Parking Brake Cable", brand:"BMW", cat:"brakes", part:"BP-2006", price:1100, stock:12, icon:"26d3", oem:"OEM 34406854805" },
  { name:"Brake Pad Wear Sensor", brand:"Mercedes-Benz", cat:"brakes", part:"BP-2007", price:380, stock:25, icon:"1f4a1", oem:"OEM A1695401617" },
  // Suspension (7)
  { name:"Gas Shock Absorber (front)", brand:"BMW", cat:"suspension", part:"BP-3001", price:3900, stock:10, icon:"1f529", oem:"OEM 31316866634" },
  { name:"Control Arm with Bushing", brand:"Mercedes-Benz", cat:"suspension", part:"BP-3002", price:2800, stock:9, icon:"1f6e0", oem:"OEM A2043308111" },
  { name:"Ball Joint (lower)", brand:"Audi", cat:"suspension", part:"BP-3003", price:890, stock:20, icon:"1f529", oem:"OEM 8K0407689G" },
  { name:"Coil Spring (rear)", brand:"Volkswagen", cat:"suspension", part:"BP-3004", price:1450, stock:13, icon:"26d3", oem:"OEM 1K0511115BG" },
  { name:"Sway Bar Link", brand:"Porsche", cat:"suspension", part:"BP-3005", price:1250, stock:16, icon:"1f527", oem:"OEM 97034306904" },
  { name:"Strut Mount Bearing", brand:"BMW", cat:"suspension", part:"BP-3006", price:780, stock:19, icon:"2699", oem:"OEM 31306852158" },
  { name:"Air Suspension Compressor", brand:"Mercedes-Benz", cat:"suspension", part:"BP-3007", price:15800, stock:2, icon:"1f4a8", oem:"OEM A0993200104" },
  // Filters (5)
  { name:"Engine Oil Filter", brand:"BMW", cat:"filters", part:"BP-4001", price:340, stock:55, icon:"1f6e2", oem:"OEM 11428583898" },
  { name:"Air Filter", brand:"Audi", cat:"filters", part:"BP-4002", price:520, stock:34, icon:"1f4a8", oem:"OEM 8K0133843E" },
  { name:"Cabin Pollen Filter", brand:"Mercedes-Benz", cat:"filters", part:"BP-4003", price:610, stock:28, icon:"2744", oem:"OEM A2058350147" },
  { name:"Fuel Filter", brand:"Volkswagen", cat:"filters", part:"BP-4004", price:730, stock:21, icon:"1f4a7", oem:"OEM 1K0201051K" },
  { name:"Activated Carbon Cabin Filter", brand:"Porsche", cat:"filters", part:"BP-4005", price:980, stock:14, icon:"1f321", oem:"OEM 99157362300" },
  // Electrical (7)
  { name:"AGM Battery 80Ah", brand:"BMW", cat:"electrical", part:"BP-5001", price:8900, stock:6, icon:"1f50b", oem:"OEM 61217604802" },
  { name:"Alternator 180A", brand:"Mercedes-Benz", cat:"electrical", part:"BP-5002", price:11500, stock:3, icon:"26a1", oem:"OEM A0009061222" },
  { name:"Starter Motor", brand:"Audi", cat:"electrical", part:"BP-5003", price:6800, stock:5, icon:"1f50c", oem:"OEM 06L911021B" },
  { name:"Xenon Headlight Bulb D3S", brand:"Porsche", cat:"electrical", part:"BP-5004", price:2400, stock:11, icon:"1f4a1", oem:"OEM 95863123900" },
  { name:"Window Regulator Motor", brand:"Volkswagen", cat:"electrical", part:"BP-5005", price:1950, stock:9, icon:"1f529", oem:"OEM 5K4959701" },
  { name:"Wiper Blades (pair, 24\"/19\")", brand:"BMW", cat:"electrical", part:"BP-5006", price:690, stock:33, icon:"1f4a7", oem:"OEM 61612406427" },
  { name:"Parking Sensor", brand:"Mercedes-Benz", cat:"electrical", part:"BP-5007", price:1350, stock:17, icon:"1f6a8", oem:"OEM A0009055604" },
  // Transmission (6)
  { name:"Clutch Kit (3-piece)", brand:"Volkswagen", cat:"transmission", part:"BP-6001", price:9200, stock:4, icon:"2699", oem:"OEM 02M141671A" },
  { name:"Dual-Mass Flywheel", brand:"BMW", cat:"transmission", part:"BP-6002", price:13400, stock:2, icon:"1f6de", oem:"OEM 21207542984" },
  { name:"CV Joint Kit (outer)", brand:"Audi", cat:"transmission", part:"BP-6003", price:2200, stock:12, icon:"1f6e0", oem:"OEM 8K0498099B" },
  { name:"Automatic Gearbox Oil (1L)", brand:"Mercedes-Benz", cat:"transmission", part:"BP-6004", price:1150, stock:26, icon:"1f6e2", oem:"OEM A0019894603" },
  { name:"Gear Shifter Cable", brand:"Volkswagen", cat:"transmission", part:"BP-6005", price:1750, stock:7, icon:"26d3", oem:"OEM 1K0711266Q" },
  { name:"Differential Oil Seal", brand:"Porsche", cat:"transmission", part:"BP-6006", price:540, stock:15, icon:"1f534", oem:"OEM 99911351940" },
  // Cooling (6)
  { name:"Engine Radiator", brand:"BMW", cat:"cooling", part:"BP-7001", price:7800, stock:5, icon:"2744", oem:"OEM 17118672106" },
  { name:"Thermostat with Housing", brand:"Audi", cat:"cooling", part:"BP-7002", price:1680, stock:13, icon:"1f321", oem:"OEM 06L121111M" },
  { name:"G13 Coolant (1.5L)", brand:"Volkswagen", cat:"cooling", part:"BP-7003", price:460, stock:38, icon:"1f4a7", oem:"OEM G 013 A8J M1" },
  { name:"Electric Radiator Fan", brand:"Mercedes-Benz", cat:"cooling", part:"BP-7004", price:4300, stock:6, icon:"1f4a8", oem:"OEM A2049066802" },
  { name:"Coolant Expansion Tank", brand:"BMW", cat:"cooling", part:"BP-7005", price:1320, stock:10, icon:"1f9ca", oem:"OEM 17138610656" },
  { name:"Water Pump", brand:"Porsche", cat:"cooling", part:"BP-7006", price:5600, stock:4, icon:"1f6e2", oem:"OEM 94810601104" },
  // Body & Lights (8)
  { name:"LED Headlight Assembly (left)", brand:"Audi", cat:"body", part:"BP-8001", price:24500, stock:2, icon:"1f4a1", oem:"OEM 8V0941033C" },
  { name:"Side Mirror (heated, right)", brand:"Volkswagen", cat:"body", part:"BP-8002", price:3900, stock:6, icon:"1f697", oem:"OEM 5G0857502" },
  { name:"LED Tail Light (right)", brand:"Mercedes-Benz", cat:"body", part:"BP-8003", price:11800, stock:3, icon:"1f6a8", oem:"OEM A2059064003" },
  { name:"Front Bumper Grille", brand:"BMW", cat:"body", part:"BP-8004", price:2100, stock:8, icon:"1f6de", oem:"OEM 51118062503" },
  { name:"Door Handle (exterior, left)", brand:"Audi", cat:"body", part:"BP-8005", price:880, stock:14, icon:"1f527", oem:"OEM 8V0837205A" },
  { name:"Hood Gas Strut (pair)", brand:"Porsche", cat:"body", part:"BP-8006", price:1480, stock:9, icon:"1f529", oem:"OEM 99151155100" },
  { name:"Fog Light (left)", brand:"Volkswagen", cat:"body", part:"BP-8007", price:1150, stock:11, icon:"1f4a1", oem:"OEM 5G0941699B" },
  { name:"Windshield Washer Pump", brand:"Mercedes-Benz", cat:"body", part:"BP-8008", price:640, stock:23, icon:"1f4a7", oem:"OEM A2048660221" }
];

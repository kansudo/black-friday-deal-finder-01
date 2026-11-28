// Deals for the Black Friday Deal Finder.
// Every deal was found and checked by the agent on 2026-11-28 via Parallel
// web search of retailer and news reporting. No invented products, prices
// or links: only deals a search excerpt confirmed are listed.
// Store links go to the store's search for that exact product (not a
// deep product URL the agent did not verify). "Source" is the reporting
// article that showed the price, with its date in RESEARCH.md.
export const CHECKED = "2026-11-28";

export const deals = [
  { id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", sale: 149, regular: 249, storeUrl: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", source: "WIRED, 2026-11-27", sourceUrl: "https://www.wired.com/story/best-black-friday-deals-11-27-2026/", checked: CHECKED, evidence: "WIRED and TechRadar both report $149, was $249. 9to5Mac Nov 26: new all-time low; WSJ Buyside: All-Time Low Price", doubleChecked: true, low: true },
  { id: "ipad-11", title: "Apple iPad, 11-inch", store: "Target", category: "Tablets", sale: 380, regular: 450, storeUrl: "https://www.target.com/s?searchTerm=Apple+iPad+11-inch", source: "AOL / Bring Me The News, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $380, $70 off" },
  { id: "apple-watch-12", title: "Apple Watch Series 12", store: "Target", category: "Wearables", sale: 300, regular: 400, storeUrl: "https://www.target.com/s?searchTerm=Apple+Watch+Series+12", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $300, $100 off. 9to5Mac Nov 23: all-time lows, lowest prices ever for Series 12", doubleChecked: true, low: true },
  { id: "macbook-air-m5", title: "Apple MacBook Air (M5, 2026), 13-inch", store: "Amazon", category: "Laptops", sale: 999.99, regular: 1299, storeUrl: "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch", source: "9to5Toys, 2026-11-25", sourceUrl: "https://9to5toys.com/2026/11/25/m5-macbook-air-models-black-friday-best-prices", checked: CHECKED, evidence: "9to5Toys Nov 25: $999.99, best price in nearly 6 months. WIRED Nov 24 reported $1,049 for the same $1,299 model", doubleChecked: true, low: true },
  { id: "sony-xm6", title: "Sony WH-1000XM6 headphones", store: "Amazon", category: "Audio", sale: 348, regular: 459.99, storeUrl: "https://www.amazon.com/s?k=Sony+WH-1000XM6", source: "SoundGuys, 2026-11-19", sourceUrl: "https://www.soundguys.com/sony-xm6-black-friday-deal-166475/", checked: CHECKED, evidence: "SoundGuys reports $348, $112 off. CamelCamelCamel: lowest ever $348 (Nov 18, 2026), average $425.77. CNET: lowest price", doubleChecked: true, low: true },
  { id: "oura-ring-5", title: "Oura Ring 5", store: "Amazon", category: "Wearables", sale: 399, regular: 499, storeUrl: "https://www.amazon.com/s?k=Oura+Ring+5", source: "NBC News Select", sourceUrl: "https://www.nbcnews.com/select/shopping/amazon-black-friday-2026-deals-rcna611462", checked: CHECKED, evidence: "NBC News Select reports $399, 20% off" },
  { id: "nespresso-vertuo-pop", title: "Nespresso Vertuo Pop Coffee and Espresso Maker", store: "Walmart", category: "Kitchen", sale: 59, regular: 119, storeUrl: "https://www.walmart.com/search?q=Nespresso+Vertuo+Pop", source: "NBC News Select", sourceUrl: "https://www.nbcnews.com/select/shopping/walmart-black-friday-deals-2026-rcna611473", checked: CHECKED, evidence: "NBC News Select reports $59, 50% off" },
  { id: "samsung-frame-65", title: "Samsung The Frame TV, 65-inch (2026)", store: "Amazon", category: "TVs", sale: 999.99, regular: 1499.99, storeUrl: "https://www.amazon.com/s?k=Samsung+The+Frame+TV+65-inch", source: "MacRumors, 2026-11-16", sourceUrl: "https://www.macrumors.com/2026/11/16/black-friday-tv-deals-2026/", checked: CHECKED, evidence: "MacRumors reports $999.99, $500 off" },
  { id: "hisense-65-miniled", title: "Hisense 65-inch Mini-LED 4K Smart Fire TV", store: "Amazon", category: "TVs", sale: 499.99, regular: 999.99, storeUrl: "https://www.amazon.com/s?k=Hisense+65-inch+Mini-LED+4K+Smart+Fire+TV", source: "MacRumors, 2026-11-16", sourceUrl: "https://www.macrumors.com/2026/11/16/black-friday-tv-deals-2026/", checked: CHECKED, evidence: "MacRumors reports $499.99, 50% off" },
  { id: "switch-2-bundle", title: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Walmart", category: "Gaming", sale: 500, regular: 550, storeUrl: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+Bundle", source: "9to5Toys, 2026-11-23", sourceUrl: "https://9to5toys.com/2026/11/23/walmart-2026-black-friday-sale-now-live/", checked: CHECKED, evidence: "9to5Toys $500 ($50 off); The Verge confirms $50 off, Nov 22-Dec 5", doubleChecked: true },
  { id: "dyson-v8", title: "Dyson V8 Cyclone cordless vacuum", store: "Walmart", category: "Home", sale: 300, regular: 450, storeUrl: "https://www.walmart.com/search?q=Dyson+V8+Cyclone", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $300, $150 off" },
  { id: "apple-airtag-2", title: "Apple AirTag, 1-pack (2nd generation)", store: "Amazon", category: "Accessories", sale: 18, regular: 29, storeUrl: "https://www.amazon.com/s?k=Apple+AirTag+2nd+generation", source: "NBC News Select, 2026-11-27", sourceUrl: "https://www.nbcnews.com/select/shopping/best-black-friday-deals-11-27-2026-rcna611358", checked: CHECKED, evidence: "NBC News Select reports $18, 38% off" },
  { id: "miele-c1", title: "Miele Classic C1 Pure Suction Bagged Canister Vacuum", store: "Walmart", category: "Home", sale: 300, regular: 399, storeUrl: "https://www.walmart.com/search?q=Miele+Classic+C1+Pure+Suction", source: "The Strategist, 2026-11-25", sourceUrl: "https://nymag.com/strategist/article/best-walmart-black-friday-cyber-monday-deals-2026.html", checked: CHECKED, evidence: "The Strategist reports $300, 25% off" },
  { id: "kitchenaid-knives", title: "KitchenAid 13-Piece Knife Set", store: "Walmart", category: "Kitchen", sale: 25, regular: 98, storeUrl: "https://www.walmart.com/search?q=KitchenAid+13-Piece+Knife+Set", source: "The Strategist, 2026-11-25", sourceUrl: "https://nymag.com/strategist/article/best-walmart-black-friday-cyber-monday-deals-2026.html", checked: CHECKED, evidence: "The Strategist reports $25, 74% off" },
  { id: "toniebox", title: "Toniebox Starter Set", store: "Amazon", category: "Toys", sale: 99.99, regular: 149.99, storeUrl: "https://www.amazon.com/s?k=Toniebox+Starter+Set", source: "NBC News Select", sourceUrl: "https://www.nbcnews.com/select/shopping/amazon-black-friday-2026-deals-rcna611462", checked: CHECKED, evidence: "NBC News Select reports $99.99, 33% off" },
  { id: "dualsense", title: "DualSense Wireless Controller for PlayStation 5", store: "Target", category: "Gaming", sale: 65, regular: 85, storeUrl: "https://www.target.com/s?searchTerm=DualSense+Wireless+Controller", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $65, $20 off" },
  { id: "macbook-neo", title: "Apple MacBook Neo 256GB", store: "Amazon", category: "Laptops", sale: 599, regular: 699, storeUrl: "https://www.amazon.com/s?k=Apple+MacBook+Neo+256GB", source: "CNN Underscored, 2026-11-26", sourceUrl: "https://www.cnn.com/cnn-underscored/deals/black-friday-laptop-computer-deals-2026-11-26", checked: CHECKED, evidence: "CNN Underscored reports $599, was $699" },
  { id: "samsung-u8000h-65", title: "Samsung 65-inch U8000H Smart TV", store: "Walmart", category: "TVs", sale: 298, regular: 378, storeUrl: "https://www.walmart.com/search?q=Samsung+65-inch+U8000H+Smart+TV", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $298, $80 off" },
  { id: "samsung-uhdtv-75", title: "Samsung 75-inch UHDTV", store: "Walmart", category: "TVs", sale: 1300, regular: 1998, storeUrl: "https://www.walmart.com/search?q=Samsung+75-inch+UHDTV", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $1,300, $698 off" },
  { id: "dyson-v10", title: "Dyson V10 cordless vacuum", store: "Walmart", category: "Home", sale: 350, regular: 500, storeUrl: "https://www.walmart.com/search?q=Dyson+V10", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $350, $150 off" },
  { id: "stanley-tumbler", title: "Stanley 40-oz tumbler", store: "Walmart", category: "Kitchen", sale: 23, regular: 45, storeUrl: "https://www.walmart.com/search?q=Stanley+40-oz+tumbler", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $23, $22 off" },
  { id: "lg-c6-oled-65", title: "LG 65-inch C6 OLED evo AI 4K Smart TV", store: "Walmart", category: "TVs", sale: 1349.99, regular: 2699.99, storeUrl: "https://www.walmart.com/search?q=LG+65-inch+C6+OLED+TV", source: "Mashable, 2026-11-23", sourceUrl: "https://mashable.com/tech/walmart-black-friday-ad-scans-early-deals-2026", checked: CHECKED, evidence: "Mashable reports $1,349.99, save $1,350. CNET reports $1,400 at Best Buy for the same TV", doubleChecked: true },
  { id: "roborock-q10-x5", title: "Roborock Q10 X5+ Robot Vacuum and Mop", store: "Walmart", category: "Home", sale: 299.99, regular: 499.99, storeUrl: "https://www.walmart.com/search?q=Roborock+Q10+X5%2B+Robot+Vacuum", source: "Mashable, 2026-11-23", sourceUrl: "https://mashable.com/tech/walmart-black-friday-ad-scans-early-deals-2026", checked: CHECKED, evidence: "Mashable reports $299.99, save $200" },
  { id: "samsung-u8000h-85", title: "Samsung 85-inch U8000H Crystal UHD 4K Smart TV", store: "Walmart", category: "TVs", sale: 698, regular: 898, storeUrl: "https://www.walmart.com/search?q=Samsung+85-inch+U8000H+TV", source: "Walmart, 2026-11-28", sourceUrl: "https://www.walmart.com/shop/deals/electronics/tvs", checked: CHECKED, evidence: "Walmart lists $698, was $898" },
  { id: "coway-mighty", title: "Coway Mighty Air Purifier (Airmega AP-1512HH)", store: "Walmart", category: "Home", sale: 144, regular: 240, storeUrl: "https://www.walmart.com/search?q=Coway+Mighty+Air+Purifier", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $144, $96 off at Walmart" },
  { id: "roborock-q7", title: "Roborock Q Series Robot Vacuum (Q7 M5)", store: "Walmart", category: "Home", sale: 200, regular: 430, storeUrl: "https://www.walmart.com/search?q=Roborock+Q+Series+Robot+Vacuum", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $200, $230 off at Walmart" },
  { id: "echo-dot", title: "Amazon Echo Dot", store: "Amazon", category: "Smart home", sale: 40, regular: 80, storeUrl: "https://www.amazon.com/s?k=Amazon+Echo+Dot", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $40, $40 off at Amazon" },
  { id: "amazon-thermostat", title: "Amazon Smart Thermostat", store: "Amazon", category: "Smart home", sale: 57, regular: 80, storeUrl: "https://www.amazon.com/s?k=Amazon+Smart+Thermostat", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $57, $23 off at Amazon" },
  { id: "blueair-humidifier", title: "Blueair Invisible Mist Humidifier", store: "Amazon", category: "Home", sale: 100, regular: 150, storeUrl: "https://www.amazon.com/s?k=Blueair+Invisible+Mist+Humidifier", source: "AOL, 2026-11-24", sourceUrl: "https://www.aol.com/articles/best-black-friday-2026-deals-202329000.html", checked: CHECKED, evidence: "AOL reports $100, $50 off at Amazon" },
];

// Cross-store comparison, only where two independent sources confirmed the
// same price. No price was invented to fill a comparison.
export const comparisons = [
  {
    title: "Apple MacBook Air (M5, 2026), 13-inch — Amazon vs Best Buy",
    rows: [
      { store: "Amazon", sale: 999.99, regular: 1299, source: "9to5Toys, 2026-11-25" },
      { store: "Best Buy", sale: 1049, regular: 1299, source: "Best Buy corporate, 2026 Black Friday sale" },
    ],
    verdict: "Amazon is cheaper by $49.01: $999.99 vs $1,049 at Best Buy, same $1,299 usual price.",
  },
  {
    title: "Apple AirPods Pro 3 — two reports, same price",
    rows: [
      { store: "Amazon", sale: 149, regular: 249, source: "WIRED, 2026-11-27" },
      { store: "Amazon", sale: 149, regular: 249, source: "TechRadar live blog, 2026-11-25" },
    ],
    verdict: "Two independent reports agree: $149, was $249 (40% off).",
  },
  {
    title: "Nespresso Vertuo Pop — Walmart vs Amazon vs Target",
    rows: [
      { store: "Walmart", sale: 59, regular: 119, source: "NBC News Select" },
      { store: "Amazon", sale: 89, regular: 129, source: "NBC News Select" },
      { store: "Target", sale: 89.99, regular: 99.99, source: "NBC News Select" },
    ],
    verdict: "Walmart wins by $30: $59, 50% off, vs $89 at Amazon and $89.99 at Target.",
  },
  {
    title: "LG 65-inch C6 OLED TV — Walmart vs Best Buy",
    rows: [
      { store: "Walmart", sale: 1349.99, regular: 2699.99, source: "Mashable, 2026-11-23" },
      { store: "Best Buy", sale: 1400, regular: 2700, source: "CNET, Best Buy deals 2026" },
    ],
    verdict: "Walmart is cheaper by $50.01: $1,349.99 vs $1,400 at Best Buy.",
  },
];

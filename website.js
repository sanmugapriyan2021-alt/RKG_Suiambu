function cleanEnglishText(str) {
  if (!str || typeof str !== 'string') return '';
  let s = str
    .replace(/\s*\([^)]*[^\x20-\x7E][^)]*\)/g, '')
    .replace(/\s*\(\s*\d*\s*\)/g, '')
    .replace(/\s*\(\s*\)/g, '')
    .replace(/[^\x20-\x7E\r\n\t]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  s = s.replace(/\s*\(\s*\)$/g, '').trim();
  return s;
}

// Sanitize product names removing empty brackets or leftover artifacts
function sanitizeProductName(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .replace(/\s*\([^)]*[^\x20-\x7E][^)]*\)/g, '')
    .replace(/\s*\(\s*[0-9]*\s*\)/g, '')
    .replace(/[^\x20-\x7E\r\n\t]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * RKG SUIAMBU - Official Client-Facing E-Commerce Website & Web Application
 * Live Firebase Realtime & Firestore Stock Synchronization Engine
 * Full Royal Navy Blue (#020617, #0a192f, #1e3a8a) & Amber Gold Palette
 * WhatsApp Direct, WhatsApp Business, GPS Navigation & Instagram Integration
 */

// --- Firebase Configuration & Official Cloud Engine ---
const FIREBASE_API_KEY = "AIzaSyBsj4oPP0UJBEtXqfC4JH3s4QDX-lUaGyE";
const FIREBASE_PROJECT_ID = "rkg-suiambu";
const FIRESTORE_DATABASE_ID = "(default)";
const FIRESTORE_REST_BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/${FIRESTORE_DATABASE_ID}/documents`;

const IS_LOCAL_ENV = typeof window !== 'undefined' && (
  ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname) ||
  window.location.hostname.startsWith("192.168.")
);

const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
  authDomain: "rkg-suiambu.firebaseapp.com",
  projectId: FIREBASE_PROJECT_ID,
  storageBucket: "rkg-suiambu.firebasestorage.app",
  messagingSenderId: "803808968937",
  appId: "1:803808968937:web:1af66f01b6a74d3429f078"
};

let firestoreDb = null;
let realtimeDb = null;

try {
  if (typeof firebase !== 'undefined') {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    try {
      firestoreDb = firebase.app().firestore(FIRESTORE_DATABASE_ID);
    } catch (e) {
      firestoreDb = firebase.firestore();
    }
    if (firebase.database) {
      realtimeDb = firebase.database();
    }
    console.log("⚡ Firebase Client SDK initialized with project:", FIREBASE_PROJECT_ID, "Database:", FIRESTORE_DATABASE_ID);
  }
} catch (err) {
  console.log("Firebase connection initialized with cloud fallback:", err);
}

// Convert JS Objects to Firestore REST JSON Fields Format
function convertToFirestoreFields(data) {
  const fields = {};
  for (const k in data) {
    const val = data[k];
    if (val === null || val === undefined) {
      fields[k] = { nullValue: null };
    } else if (typeof val === 'boolean') {
      fields[k] = { booleanValue: val };
    } else if (typeof val === 'number') {
      fields[k] = { doubleValue: Number(val) };
    } else if (typeof val === 'string') {
      fields[k] = { stringValue: val };
    } else if (Array.isArray(val)) {
      fields[k] = { arrayValue: { values: val.map(x => ({ stringValue: String(x) })) } };
    } else if (typeof val === 'object') {
      fields[k] = { mapValue: { fields: convertToFirestoreFields(val) } };
    } else {
      fields[k] = { stringValue: String(val) };
    }
  }
  return fields;
}

// Guaranteed Direct Firestore REST Document Synchronizer
async function syncDocToFirestoreREST(collection, docId, data) {
  try {
    const url = `${FIRESTORE_REST_BASE}/${collection}/${docId}?key=${FIREBASE_API_KEY}`;
    const fields = convertToFirestoreFields(data);
    const res = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields })
    });
    if (res.ok) {
      console.log(`⚡ [Firestore REST] Synced ${collection}/${docId} successfully`);
      return true;
    } else {
      console.log(`Firestore REST notice (${res.status}) on ${collection}/${docId}`);
      return false;
    }
  } catch (err) {
    console.log(`Firestore REST sync error on ${collection}/${docId}:`, err);
    return false;
  }
}

// --- Default Product Catalog with Live High-Res Image Mapping ---
const DEFAULT_PRODUCTS = [
  {
    id: "aa01", code: "aa01", doc_id: "aa01",
    name: "Pure Cold-Pressed Groundnut Oil 1L",
    tamil_name: "",
    category: "OILS", brand: "RKG Suyambu", uom: "LITRE",
    price: 270, wholesale_price: 245, stock_qty: 443, status: "Available",
    image: "products/peanut_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa02", code: "aa02", doc_id: "aa02",
    name: "Pure Cold-Pressed Sesame/Gingelly Oil 1L",
    tamil_name: "",
    category: "OILS", brand: "RKG Suyambu", uom: "LITRE",
    price: 420, wholesale_price: 380, stock_qty: 299, status: "Available",
    image: "products/gingelly_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa03", code: "aa03", doc_id: "aa03",
    name: "Suyambu Coconut Oil (5L Can)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "CAN_5L",
    price: 1700, wholesale_price: 1450, stock_qty: 50, status: "Available",
    image: "products/coconut_oil_5l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa04", code: "aa04", doc_id: "aa04",
    name: "Suyambu Coconut Oil (1L Bottle)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "LITRE",
    price: 400, wholesale_price: 285, stock_qty: 120, status: "Available",
    image: "products/coconut_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa05", code: "aa05", doc_id: "aa05",
    name: "Suyambu Coconut Oil (500ml)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "PACKET_500ML",
    price: 150, wholesale_price: 145, stock_qty: 80, status: "Available",
    image: "products/coconut_oil_500ml.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa06", code: "aa06", doc_id: "aa06",
    name: "Suyambu Peanut Oil (5L Can)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "CAN_5L",
    price: 1300, wholesale_price: 1250, stock_qty: 35, status: "Available",
    image: "products/peanut_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa07", code: "aa07", doc_id: "aa07",
    name: "Suyambu Peanut Oil (1L Bottle)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "LITRE",
    price: 260, wholesale_price: 250, stock_qty: 110, status: "Available",
    image: "products/peanut_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa08", code: "aa08", doc_id: "aa08",
    name: "Suyambu Peanut Oil (500ml)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "PACKET_500ML",
    price: 140, wholesale_price: 135, stock_qty: 75, status: "Available",
    image: "products/peanut_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa09", code: "aa09", doc_id: "aa09",
    name: "Suyambu Gingelly Oil (5L Can)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "CAN_5L",
    price: 1750, wholesale_price: 1680, stock_qty: 30, status: "Available",
    image: "products/gingelly_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa10", code: "aa10", doc_id: "aa10",
    name: "Suyambu Gingelly Oil (1L Bottle)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "LITRE",
    price: 350, wholesale_price: 335, stock_qty: 95, status: "Available",
    image: "products/gingelly_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa11", code: "aa11", doc_id: "aa11",
    name: "Suyambu Gingelly Oil (500ml)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "PACKET_500ML",
    price: 180, wholesale_price: 175, stock_qty: 60, status: "Available",
    image: "products/gingelly_oil_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa12", code: "aa12", doc_id: "aa12",
    name: "Suyambu Velakku Ennai (1L)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "LITRE",
    price: 240, wholesale_price: 225, stock_qty: 50, status: "Available",
    image: "products/velakku_ennai_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "aa13", code: "aa13", doc_id: "aa13",
    name: "Suyambu Velakku Ennai (500ml)",
    tamil_name: "",
    category: "OILS", brand: "Suyambu", uom: "PACKET_500ML",
    price: 120, wholesale_price: 115, stock_qty: 70, status: "Available",
    image: "products/velakku_ennai_1l.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "cc01", code: "cc01", doc_id: "cc01",
    name: "Groundnut Oil Cake / Pinac 50kg",
    tamil_name: "",
    category: "BYPRODUCTS", brand: "RKG Suyambu", uom: "BAG_50KG",
    price: 2100, wholesale_price: 1980, stock_qty: -176, status: "Low Stock",
    image: "products/groundnut_oil_cake_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "cc02", code: "cc02", doc_id: "cc02",
    name: "Sesame Oil Cake / Pinac 50kg",
    tamil_name: "",
    category: "BYPRODUCTS", brand: "RKG Suyambu", uom: "BAG_50KG",
    price: 2400, wholesale_price: 2250, stock_qty: 60, status: "Available",
    image: "products/sesame_oil_cake_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "cc03", code: "cc03", doc_id: "cc03",
    name: "Suyambu Coconut Punnakku (1 kg)",
    tamil_name: "",
    category: "BYPRODUCTS", brand: "Suyambu", uom: "KG",
    price: 40, wholesale_price: 38, stock_qty: 400, status: "Available",
    image: "products/groundnut_oil_cake_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "dd01", code: "dd01", doc_id: "dd01",
    name: "RKG Special Cattle Feed Mash 50kg",
    tamil_name: "",
    category: "FEEDS", brand: "RKG", uom: "BAG_50KG",
    price: 1400, wholesale_price: 1320, stock_qty: 459, status: "Available",
    image: "products/rkg_special_feed_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "dd02", code: "dd02", doc_id: "dd02",
    name: "Suyambu Nayam Polished Thavudu (50 kg Bag)",
    tamil_name: "",
    category: "BYPRODUCTS", brand: "Suyambu", uom: "BAG_50KG",
    price: 880, wholesale_price: 840, stock_qty: 90, status: "Available",
    image: "products/rkg_feed_pellets_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "dd03", code: "dd03", doc_id: "dd03",
    name: "Suyambu Corn Powder (50 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Suyambu", uom: "BAG_50KG",
    price: 1700, wholesale_price: 1620, stock_qty: 50, status: "Available",
    image: "products/corn_powder_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "dd04", code: "dd04", doc_id: "dd04",
    name: "Suyambu Sambar Powder (200g Packet)",
    tamil_name: "",
    category: "MASALA", brand: "Suyambu", uom: "PACKET_200G",
    price: 100, wholesale_price: 92, stock_qty: 100, status: "Available",
    image: "products/sambar_powder_200g.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "dd05", code: "dd05", doc_id: "dd05",
    name: "Suyambu Mutton Masala Powder (200g Packet)",
    tamil_name: "",
    category: "MASALA", brand: "Suyambu", uom: "PACKET_200G",
    price: 100, wholesale_price: 92, stock_qty: 100, status: "Available",
    image: "products/mutton_masala_200g.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg01", code: "gg01", doc_id: "gg01",
    name: "RKG High Milk-Yield Feed Pellets 50kg",
    tamil_name: "",
    category: "FEEDS", brand: "RKG", uom: "BAG_50KG",
    price: 1650, wholesale_price: 1550, stock_qty: 117, status: "Available",
    image: "products/rkg_feed_pellets_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg02", code: "gg02", doc_id: "gg02",
    name: "Cleaned & Packaged Kambu Rice 1kg",
    tamil_name: "",
    category: "MILLETS", brand: "RKG Suyambu", uom: "PACKET_1KG",
    price: 65, wholesale_price: 55, stock_qty: 1248, status: "Available",
    image: "products/cleaned_kambu_1kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg03", code: "gg03", doc_id: "gg03",
    name: "Suyambu Cotton Seeds (50 kg Bag)",
    tamil_name: "",
    category: "FEEDS", brand: "Suyambu", uom: "BAG_50KG",
    price: 2500, wholesale_price: 2400, stock_qty: 60, status: "Available",
    image: "products/cotton_seeds_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg04", code: "gg04", doc_id: "gg04",
    name: "Suyambu Cotton Seeds (1 kg)",
    tamil_name: "",
    category: "FEEDS", brand: "Suyambu", uom: "KG",
    price: 50, wholesale_price: 48, stock_qty: 350, status: "Available",
    image: "products/cotton_seeds_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg05", code: "gg05", doc_id: "gg05",
    name: "Suyambu Paruthi Seeds Processed (40 kg Bag)",
    tamil_name: "",
    category: "FEEDS", brand: "Suyambu", uom: "BAG_40KG",
    price: 2100, wholesale_price: 2000, stock_qty: 40, status: "Available",
    image: "products/cotton_seeds_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg06", code: "gg06", doc_id: "gg06",
    name: "Suyambu Nayam Mixed Feeds (50 kg Bag)",
    tamil_name: "",
    category: "FEEDS", brand: "Suyambu", uom: "BAG_50KG",
    price: 1400, wholesale_price: 1350, stock_qty: 85, status: "Available",
    image: "products/rkg_special_feed_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg07", code: "gg07", doc_id: "gg07",
    name: "Suyambu Corn (Maize Grain - 1 kg)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Suyambu", uom: "KG",
    price: 32, wholesale_price: 30, stock_qty: 800, status: "Available",
    image: "products/corn_powder_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg08", code: "gg08", doc_id: "gg08",
    name: "Krishi Bio Pass Cattle Feed (70 kg Bag)",
    tamil_name: "",
    category: "FEEDS", brand: "Krishi", uom: "BAG_70KG",
    price: 1900, wholesale_price: 1820, stock_qty: 40, status: "Available",
    image: "products/krishi_bio_pass_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg09", code: "gg09", doc_id: "gg09",
    name: "Krishi Bio Pass Cattle Feed (50 kg Bag)",
    tamil_name: "",
    category: "FEEDS", brand: "Krishi", uom: "BAG_50KG",
    price: 1400, wholesale_price: 1340, stock_qty: 65, status: "Available",
    image: "products/krishi_bio_pass_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg10", code: "gg10", doc_id: "gg10",
    name: "Krishi Bio Pass Cattle Feed (20 kg Bag)",
    tamil_name: "",
    category: "FEEDS", brand: "Krishi", uom: "BAG_20KG",
    price: 600, wholesale_price: 570, stock_qty: 45, status: "Available",
    image: "products/krishi_bio_pass_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg11", code: "gg11", doc_id: "gg11",
    name: "Krishi ProBest Cattle Feed (70 kg Bag)",
    tamil_name: "",
    category: "FEEDS", brand: "Krishi", uom: "BAG_70KG",
    price: 2100, wholesale_price: 2020, stock_qty: 35, status: "Available",
    image: "products/krishi_probest_70kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg12", code: "gg12", doc_id: "gg12",
    name: "Krishi Chicken Feed (50 kg Bag)",
    tamil_name: "",
    category: "FEEDS", brand: "Krishi", uom: "BAG_50KG",
    price: 2400, wholesale_price: 2300, stock_qty: 30, status: "Available",
    image: "products/krishi_chicken_feed_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg13", code: "gg13", doc_id: "gg13",
    name: "Krishi Chicken Feed (1 kg)",
    tamil_name: "",
    category: "FEEDS", brand: "Krishi", uom: "KG",
    price: 50, wholesale_price: 48, stock_qty: 250, status: "Available",
    image: "products/krishi_chicken_feed_50kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg14", code: "gg14", doc_id: "gg14",
    name: "Suyambu Wheat (1 kg)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Suyambu", uom: "KG",
    price: 70, wholesale_price: 66, stock_qty: 300, status: "Available",
    image: "products/suyambu_wheat_1kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg15", code: "gg15", doc_id: "gg15",
    name: "Suyambu Ragi / Finger Millet (1 kg)",
    tamil_name: "",
    category: "MILLETS", brand: "Suyambu", uom: "KG",
    price: 70, wholesale_price: 66, stock_qty: 280, status: "Available",
    image: "products/suyambu_ragi_1kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg16", code: "gg16", doc_id: "gg16",
    name: "Suyambu Groundnut / Peanut (1 kg)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Suyambu", uom: "KG",
    price: 150, wholesale_price: 142, stock_qty: 220, status: "Available",
    image: "products/suyambu_groundnut_1kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg17", code: "gg17", doc_id: "gg17",
    name: "Veeran Saapadu Rice (26 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Veeran", uom: "BAG_26KG",
    price: 1700, wholesale_price: 1620, stock_qty: 40, status: "Available",
    image: "products/veeran_saapadu_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg18", code: "gg18", doc_id: "gg18",
    name: "Veeran Saapadu Rice (10 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Veeran", uom: "BAG_10KG",
    price: 700, wholesale_price: 660, stock_qty: 50, status: "Available",
    image: "products/veeran_saapadu_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg19", code: "gg19", doc_id: "gg19",
    name: "Veeran Saapadu Rice (5 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Veeran", uom: "BAG_5KG",
    price: 370, wholesale_price: 350, stock_qty: 60, status: "Available",
    image: "products/veeran_saapadu_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg20", code: "gg20", doc_id: "gg20",
    name: "A1 SSS Black: Kollam Ponni Rice (26 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "A1 SSS", uom: "BAG_26KG",
    price: 2500, wholesale_price: 2400, stock_qty: 35, status: "Available",
    image: "products/kollam_ponni_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg21", code: "gg21", doc_id: "gg21",
    name: "A1 SSS Black: Kollam Ponni Rice (10 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "A1 SSS", uom: "BAG_10KG",
    price: 900, wholesale_price: 850, stock_qty: 45, status: "Available",
    image: "products/kollam_ponni_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg22", code: "gg22", doc_id: "gg22",
    name: "A1 SSS Black: Kollam Ponni Rice (5 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "A1 SSS", uom: "BAG_5KG",
    price: 500, wholesale_price: 470, stock_qty: 55, status: "Available",
    image: "products/kollam_ponni_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg23", code: "gg23", doc_id: "gg23",
    name: "Veera Shivaji IR 20 Rice (26 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Veera Shivaji", uom: "BAG_26KG",
    price: 1300, wholesale_price: 1240, stock_qty: 40, status: "Available",
    image: "products/veera_shivaji_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg24", code: "gg24", doc_id: "gg24",
    name: "Veera Shivaji IR 20 Rice (10 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Veera Shivaji", uom: "BAG_10KG",
    price: 550, wholesale_price: 520, stock_qty: 50, status: "Available",
    image: "products/veera_shivaji_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  },
  {
    id: "gg25", code: "gg25", doc_id: "gg25",
    name: "Veera Shivaji IR 20 Rice (5 kg Bag)",
    tamil_name: "",
    category: "GRAINS_RICE", brand: "Veera Shivaji", uom: "BAG_5KG",
    price: 300, wholesale_price: 285, stock_qty: 55, status: "Available",
    image: "products/veera_shivaji_rice_26kg.png",
    description: "Direct agro mill manufactured quality product from RKG Suyambu Erode-Tirupur hub."
  }
];


// Active products array
let productsData = DEFAULT_PRODUCTS.map(p => ({
  ...p,
  source: "FIREBASE_CLOUD"
}));

// Inquiry Cart State stored in LocalStorage
let inquiryCart = JSON.parse(localStorage.getItem("rkg_inquiry_cart") || "[]");
let currentCategoryFilter = 'ALL';
let currentSearchQuery = '';

// Official Company & Social Connectivity Links
const COMPANY_INFO = {
  name: "RKG Suyambu Cattle Feed & Agro Products",
  short_name: "RKG Suyambu",
  phone: "+91 94425 24147",
  whatsapp_number: "919442524147",
  whatsapp_chat_url: "https://wa.me/919442524147",
  whatsapp_business_url: "https://api.whatsapp.com/send?phone=919442524147&text=Hello%20RKG%20Suyambu%20Agro%20Products%20Team",
  gps_map_url: "https://www.google.com/maps/search/?api=1&query=11.1085,77.3411",
  instagram_url: "https://www.instagram.com/rkgsuyambu/",
  gstin: "33AAAAA9999Z1M8",
  fssai: "12424005000124",
  address: "SF No. 142/2, Main Road, Erode-Tirupur Agri Corridor, Tamil Nadu 638056"
};

// --- Realtime Company & Statutory Compliance DOM Synchronizer ---
function applyCompanyDataToDOM(data) {
  if (!data || typeof data !== 'object') return;

  if (data.gstin) {
    COMPANY_INFO.gstin = data.gstin;
    const statGstin = document.getElementById("stat-gstin");
    if (statGstin) statGstin.textContent = data.gstin;
    const footerGstin = document.getElementById("footer-gstin");
    if (footerGstin) footerGstin.textContent = data.gstin;
  }

  if (data.fssai) {
    COMPANY_INFO.fssai = data.fssai;
    const statFssai = document.getElementById("stat-fssai");
    if (statFssai) statFssai.textContent = data.fssai;
    const footerFssai = document.getElementById("footer-fssai");
    if (footerFssai) footerFssai.textContent = data.fssai;
  }

  if (data.factory_hub || data.factory_location) {
    const hub = data.factory_hub || data.factory_location;
    const statFactory = document.getElementById("stat-factory");
    if (statFactory) statFactory.textContent = hub;
  }

  if (data.daily_milling) {
    const statMilling = document.getElementById("stat-milling");
    if (statMilling) statMilling.textContent = data.daily_milling;
  }

  if (data.phone) {
    COMPANY_INFO.phone = data.phone;
    const phoneDisplays = document.querySelectorAll("#company-phone-display, .company-phone-display, #topbar-phone");
    phoneDisplays.forEach(el => { el.textContent = data.phone; });
    
    const cleanPhoneDigits = String(data.phone).replace(/\D/g, '');
    const telLinks = document.querySelectorAll("a[href^='tel:']");
    telLinks.forEach(a => { a.href = `tel:+${cleanPhoneDigits}`; });
  }

  if (data.email) {
    COMPANY_INFO.email = data.email;
    const emailDisplays = document.querySelectorAll("#company-email-display, .company-email-display");
    emailDisplays.forEach(el => { el.textContent = data.email; });
    const mailtoLinks = document.querySelectorAll("a[href^='mailto:']");
    mailtoLinks.forEach(a => { a.href = `mailto:${data.email}`; });
  }

  if (data.address) {
    COMPANY_INFO.address = data.address;
    const addrDisplays = document.querySelectorAll("#company-address-display, .company-address-display, #footer-address-display");
    addrDisplays.forEach(el => { el.textContent = data.address; });
  }

  const rawWa = data.whatsapp || data.phone;
  if (rawWa) {
    const cleanWa = String(rawWa).replace(/\D/g, '');
    if (cleanWa) {
      COMPANY_INFO.whatsapp_number = cleanWa;
      COMPANY_INFO.whatsapp_chat_url = `https://wa.me/${cleanWa}`;
      COMPANY_INFO.whatsapp_business_url = `https://api.whatsapp.com/send?phone=${cleanWa}&text=Hello%20RKG%20Suyambu%20Agro%20Products%20Team`;

      // Update all targeted WhatsApp links and buttons across the DOM
      const waSelectors = [
        "#hero-wa-btn", "#floating-wa-btn", "#contact-wa-btn", 
        "#topbar-wa-btn", "#footer-wa-btn", ".company-wa-link",
        "a[href*='wa.me']", "a[href*='whatsapp.com']"
      ];
      const waAnchors = document.querySelectorAll(waSelectors.join(","));
      waAnchors.forEach(btn => {
        try {
          const oldHref = btn.getAttribute("href") || "";
          let urlText = "Hello RKG Suyambu Agro Products Team";
          if (oldHref.includes("text=")) {
            const parts = oldHref.split("text=");
            if (parts.length > 1) {
              urlText = decodeURIComponent(parts[1].split("&")[0]);
            }
          }
          btn.href = `https://api.whatsapp.com/send?phone=${cleanWa}&text=${encodeURIComponent(urlText)}`;
        } catch (e) {
          btn.href = `https://wa.me/${cleanWa}`;
        }
      });
      console.log(`✅ [Realtime Sync] All WhatsApp buttons & links rewritten to: +${cleanWa}`);
    }
  }

  try {
    localStorage.setItem("rkg_website_company", JSON.stringify(COMPANY_INFO));
  } catch (e) {}
  console.log("⚡ [Firebase Cloud Sync] Statutory & Company Info applied:", {
    phone: COMPANY_INFO.phone,
    whatsapp: COMPANY_INFO.whatsapp_number,
    gstin: COMPANY_INFO.gstin,
    fssai: COMPANY_INFO.fssai
  });
}

// --- Live Firebase Company & Statutory Info Fetcher / Real-time Listener ---
async function loadCompanyInfoFromFirebase() {
  // 1. Initial cached fallback from LocalStorage
  try {
    const cached = JSON.parse(localStorage.getItem("rkg_website_company") || "null");
    if (cached) applyCompanyDataToDOM(cached);
  } catch (e) {}

  // 2. Universal Local Hub direct sync FIRST (Fastest, sub-10ms guaranteed when running locally)
  if (IS_LOCAL_ENV) {
    try {
      const apiBase = (window.location.origin && window.location.origin.startsWith("http")) 
        ? window.location.origin 
        : "http://localhost:8080";
      const hubRes = await fetch(`${apiBase}/api/company-info?t=` + Date.now());
      if (hubRes.ok) {
        const hubData = await hubRes.json();
        if (hubData) {
          console.log("⚡ [Universal Hub] Applied latest business WhatsApp & contact info:", hubData.whatsapp);
          applyCompanyDataToDOM(hubData);
        }
      }
    } catch (err) {}
  }

  // 3. Realtime listener on Firestore settings/company & settings/enterprise
  if (firestoreDb) {
    try {
      firestoreDb.collection("settings").doc("company").onSnapshot(doc => {
        if (doc && doc.exists) {
          applyCompanyDataToDOM(doc.data());
        }
      }, err => console.log("Firestore company listener notice:", err.message));

      firestoreDb.collection("settings").doc("enterprise").onSnapshot(doc => {
        if (doc && doc.exists) {
          applyCompanyDataToDOM(doc.data());
        }
      }, err => console.log("Firestore enterprise listener notice:", err.message));

      firestoreDb.collection("company_info").doc("enterprise").onSnapshot(doc => {
        if (doc && doc.exists) {
          applyCompanyDataToDOM(doc.data());
        }
      }, err => console.log("Firestore company_info listener notice:", err.message));
    } catch (fsErr) {
      console.log("Firestore settings attach notice:", fsErr);
    }
  }

  // 4. Realtime Database Listener
  if (realtimeDb) {
    try {
      realtimeDb.ref("settings/company").on("value", snap => {
        const val = snap.val();
        if (val) applyCompanyDataToDOM(val);
      });

      realtimeDb.ref("company_info").on("value", snap => {
        const val = snap.val();
        if (val) applyCompanyDataToDOM(val);
      });
    } catch (rtdbErr) {
      console.log("RTDB company listener notice:", rtdbErr);
    }
  }

  // 5. Direct REST fallback to ensure sync even across standalone/offline
  try {
    const rtdbRes = await fetch("https://rkg-suiambu-default-rtdb.asia-southeast1.firebasedatabase.app/settings/company.json?t=" + Date.now());
    if (rtdbRes.ok) {
      const data = await rtdbRes.json();
      if (data) applyCompanyDataToDOM(data);
    }
  } catch (err) {}

  try {
    const rtdbRes2 = await fetch("https://rkg-suiambu-default-rtdb.asia-southeast1.firebasedatabase.app/company_info.json?t=" + Date.now());
    if (rtdbRes2.ok) {
      const data2 = await rtdbRes2.json();
      if (data2) applyCompanyDataToDOM(data2);
    }
  } catch (err) {}
}

// --- Product Image Matcher ---
function resolveProductImage(p) {
  if (p.image && p.image.startsWith("products/")) return p.image;
  
  const code = (p.code || p.doc_id || p.id || '').toLowerCase();
  const name = (p.name || '').toLowerCase();

  if (code.startsWith('aa01') || (name.includes('coconut oil') && name.includes('1'))) return 'products/coconut_oil_1l.png';
  if (code.startsWith('aa02') || (name.includes('coconut oil') && name.includes('500'))) return 'products/coconut_oil_500ml.png';
  if (code.startsWith('aa03') || (name.includes('coconut oil') && name.includes('5'))) return 'products/coconut_oil_5l.png';
  if (code.startsWith('aa04') || (name.includes('groundnut oil') && name.includes('1'))) return 'products/peanut_oil_1l.png';
  if (code.startsWith('aa05') || (name.includes('groundnut oil') && name.includes('500'))) return 'products/peanut_oil_500ml.png';
  if (code.startsWith('aa06') || (name.includes('groundnut oil') && name.includes('5'))) return 'products/peanut_oil_5l.png';
  if (code.startsWith('aa07') || (name.includes('gingelly') && name.includes('1'))) return 'products/gingelly_oil_1l.png';
  if (code.startsWith('aa08') || (name.includes('gingelly') && name.includes('500'))) return 'products/gingelly_oil_500ml.png';
  if (code.startsWith('aa09') || (name.includes('gingelly') && name.includes('5'))) return 'products/gingelly_oil_5l.png';
  if (code.startsWith('aa10') || name.includes('pooja') || name.includes('lamp') || name.includes('velakku')) return 'products/velakku_ennai_1l.png';

  if (code.startsWith('gg10') || name.includes('pro-best') || name.includes('probest')) return 'products/krishi_probest_70kg.png';
  if (code.startsWith('gg11') || name.includes('supreme')) return 'products/rkg_special_feed_50kg.png';
  if (code.startsWith('gg12') || name.includes('bio-pass') || name.includes('biopass')) return 'products/krishi_bio_pass_50kg.png';
  if (code.startsWith('gg05') || name.includes('cotton') || name.includes('paruthi')) return 'products/cotton_seeds_50kg.png';
  if (code.startsWith('gg09') || name.includes('bran') || name.includes('thavudu')) return 'products/rkg_feed_pellets_50kg.png';
  if (code.startsWith('cc01') || name.includes('kadalai') || name.includes('groundnut cake')) return 'products/groundnut_oil_cake_50kg.png';
  if (code.startsWith('cc02') || name.includes('ellu') || name.includes('sesame cake')) return 'products/sesame_oil_cake_50kg.png';
  if (code.startsWith('gg14') || name.includes('chicken') || name.includes('poultry')) return 'products/krishi_chicken_feed_50kg.png';

  if (code.startsWith('gg01') || name.includes('kambu') || name.includes('pearl millet')) return 'products/cleaned_kambu_1kg.png';
  if (code.startsWith('gg02') || name.includes('ragi') || name.includes('finger millet')) return 'products/suyambu_ragi_1kg.png';
  if (code.startsWith('gg03') || (name.includes('groundnut') && name.includes('kernel'))) return 'products/suyambu_groundnut_1kg.png';
  if (code.startsWith('gg04') || name.includes('wheat')) return 'products/suyambu_wheat_1kg.png';

  if (code.startsWith('gg18') || name.includes('ponni')) return 'products/kollam_ponni_rice_26kg.png';
  if (code.startsWith('gg21') || name.includes('sivaji') || name.includes('bpt')) return 'products/veera_shivaji_rice_26kg.png';
  if (code.startsWith('gg15') || name.includes('veeran') || name.includes('saapadu')) return 'products/veeran_saapadu_rice_26kg.png';

  if (code.startsWith('dd01') || name.includes('sambar')) return 'products/sambar_powder_200g.png';
  if (code.startsWith('dd02') || name.includes('mutton') || name.includes('masala')) return 'products/mutton_masala_200g.png';

  return 'products/rkg_special_feed_50kg.png';
}

// Map raw database items to structured product model
function mapToProductList(rawList, sourceTag) {
  if (!rawList || !Array.isArray(rawList)) return [];

  return rawList.map(item => {
    const rawPrice = item.selling_price !== undefined ? item.selling_price :
                     (item.price !== undefined ? item.price :
                     (item.retail_price !== undefined ? item.retail_price :
                     (item.rate !== undefined ? item.rate :
                     (item.unit_price !== undefined ? item.unit_price : 0))));

    const rawWholesale = item.wholesale_price !== undefined ? item.wholesale_price :
                         (item.wholesale !== undefined ? item.wholesale :
                         (item.bulk_price !== undefined ? item.bulk_price : Math.round(Number(rawPrice) * 0.95)));

    const rawStock = (item.stock_qty !== undefined) ? item.stock_qty : 
                     (item.current_stock !== undefined) ? item.current_stock :
                     (item.stock !== undefined) ? item.stock :
                     (item.quantity !== undefined) ? item.quantity : 50;

    const p = {
      id: item.id || item.doc_id || item.code || Math.random().toString(),
      code: item.code || item.doc_id || item.id || '',
      doc_id: item.doc_id || item.id || item.code || '',
      name: item.name || item.product_name || 'Agro Product',
      tamil_name: item.tamil_name || '',
      category: item.category || 'FEEDS',
      brand: item.brand || 'Suyambu',
      uom: item.pack || item.uom || item.unit_of_measure || item.unit || '50 KG Bag',
      price: Number(rawPrice),
      wholesale_price: Number(rawWholesale),
      stock_qty: Number(rawStock),
      status: Number(rawStock) > 0 ? "Available" : "Low Stock",
      image: item.image || '',
      description: item.description || "Direct agro mill manufactured quality product.",
      source: sourceTag
    };

    p.image = resolveProductImage(p);
    return p;
  });
}

// --- Live Firebase Data Synchronization ---
async function syncFirebaseDataLive(showToast = false) {
  const logoRing = document.getElementById("brand-logo-ring");
  const dbStatusBadge = document.getElementById("header-db-status");

  if (logoRing) {
    logoRing.classList.add("animate-spin");
  }

  try {
    await Promise.all([
      loadProductsCatalog(),
      loadCompanyInfoFromFirebase()
    ]);
    if (dbStatusBadge) {
      dbStatusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span>Synced Live (${productsData.length} Items)</span>`;
    }
    if (showToast) {
      showSyncToast(`Firebase Cloud Database Synced: ${productsData.length} Products & Statutory Profile Updated!`);
    }
  } catch (err) {
    console.log("Live sync notice:", err);
  } finally {
    if (logoRing) {
      setTimeout(() => {
        logoRing.classList.remove("animate-spin");
      }, 500);
    }
  }
}

function showSyncToast(msg) {
  let toast = document.getElementById("sync-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "sync-toast";
    toast.className = "fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-[#0a192f] border border-amber-400 text-amber-300 px-5 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 transition-all duration-300 opacity-0 pointer-events-none";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400"></i><span>${msg}</span>`;
  if (window.lucide) lucide.createIcons();

  toast.classList.remove("opacity-0", "pointer-events-none");
  toast.classList.add("opacity-100");

  setTimeout(() => {
    toast.classList.remove("opacity-100");
    toast.classList.add("opacity-0", "pointer-events-none");
  }, 2500);
}

// --- Load Products Catalog with Live Real-time Synchronization ---
let websiteProductsRealtimeAttached = false;

function updateCartPrices() {
  if (!inquiryCart || inquiryCart.length === 0) return;
  let changed = false;
  inquiryCart.forEach(ci => {
    const ciCode = (ci.code || ci.id || ci.doc_id || "").toLowerCase();
    const p = productsData.find(x => (x.code || x.id || x.doc_id || "").toLowerCase() === ciCode);
    if (p && (ci.price !== p.price || ci.wholesale_price !== p.wholesale_price)) {
      ci.price = p.price;
      ci.wholesale_price = p.wholesale_price;
      changed = true;
    }
  });
  if (changed) {
    try { localStorage.setItem("rkg_inquiry_cart", JSON.stringify(inquiryCart)); } catch (e) {}
    renderCartDrawer();
  }
}

async function loadProductsCatalog() {
  // Ensure productsData contains all default catalog items initially
  if (!productsData || productsData.length === 0) {
    productsData = DEFAULT_PRODUCTS.map(p => ({
      ...p,
      source: "DEFAULT_CATALOG"
    }));
  }

  // 0. Primary Zero-Latency Fetch from Local Hub (/api/products)
  if (IS_LOCAL_ENV) {
    try {
      const hubApi = window.location.origin.startsWith("http")
        ? `${window.location.origin}/api/products`
        : "http://localhost:8080/api/products";
      const resHub = await fetch(hubApi);
      if (resHub.ok) {
        const hubList = await resHub.json();
        if (Array.isArray(hubList) && hubList.length > 0) {
          hubList.forEach(sp => {
            const sCode = (sp.code || sp.id || sp.doc_id || "").toLowerCase();
            const idx = productsData.findIndex(p => (p.code || p.id || p.doc_id || "").toLowerCase() === sCode);
            const pPrice = parseFloat(sp.price || sp.retail_price || sp.selling_price || 0);
            const pWho = parseFloat(sp.wholesale_price || (pPrice * 0.95));
            if (idx !== -1) {
              if (pPrice > 0) {
                productsData[idx].price = pPrice;
                productsData[idx].selling_price = pPrice;
                productsData[idx].retail_price = pPrice;
              }
              if (pWho > 0) productsData[idx].wholesale_price = pWho;
              if (sp.stock_qty !== undefined) productsData[idx].stock_qty = sp.stock_qty;
              if (sp.current_stock !== undefined) productsData[idx].stock_qty = sp.current_stock;
            } else if (pPrice > 0) {
              productsData.push({
                id: sp.code || sp.id,
                code: sp.code || sp.id,
                doc_id: sp.code || sp.id,
                name: sp.name || sp.code,
                price: pPrice,
                selling_price: pPrice,
                retail_price: pPrice,
                wholesale_price: pWho,
                stock_qty: sp.stock_qty || 100,
                is_available: true,
                source: "LOCAL_HUB"
              });
            }
          });
          updateCartPrices();
          renderCurrentView();
        }
      }
    } catch (e) {
      console.log("Local hub products fetch notice:", e);
    }

    // 0b. High-Speed Sub-10ms Realtime SSE Stream (from Local Ecosystem Server)
    if (!window.websiteSseAttached) {
      window.websiteSseAttached = true;
      try {
        const sseUrl = window.location.origin.startsWith("http")
          ? `${window.location.origin}/api/live-stream`
          : "http://localhost:8080/api/live-stream";
        const es = new EventSource(sseUrl);
        es.addEventListener("price_update", (e) => {
          try {
            const p = JSON.parse(e.data);
            console.log("⚡ [SSE] Customer Website received live price update:", p);
            const code = (p.code || p.id || "").toLowerCase();
            const oldCode = (p.old_code || "").toLowerCase();
            const newName = p.name;
            const newPrice = parseFloat(p.price || p.retail_price || p.selling_price);
            const newWho = parseFloat(p.wholesale_price || (newPrice * 0.95));

            const idx = productsData.findIndex(x => {
              const c = (x.code || x.id || x.doc_id || "").toLowerCase();
              return c === code || (oldCode && c === oldCode);
            });
            if (idx !== -1) {
              if (p.code) {
                productsData[idx].code = p.code;
                productsData[idx].id = p.code;
                productsData[idx].doc_id = p.code;
              }
              if (newName) productsData[idx].name = newName;
              if (newPrice > 0) {
                productsData[idx].price = newPrice;
                productsData[idx].selling_price = newPrice;
                productsData[idx].retail_price = newPrice;
              }
              if (newWho > 0) productsData[idx].wholesale_price = newWho;
              const newStk = p.current_stock !== undefined ? p.current_stock : (p.stock_qty !== undefined ? p.stock_qty : null);
              if (newStk !== null) {
                productsData[idx].stock_qty = parseInt(newStk);
                productsData[idx].status = parseInt(newStk) > 0 ? "Available" : "Not Available";
              }
              updateCartPrices();
              renderCurrentView();

              if (typeof showSyncToast === 'function') {
                showSyncToast(`⚡ Catalog Updated: ${productsData[idx].name || code} is ₹${newPrice}!`);
              }
            } else if (newPrice > 0 && p.code) {
              productsData.push({
                id: p.code,
                code: p.code,
                doc_id: p.code,
                name: newName || p.code,
                price: newPrice,
                selling_price: newPrice,
                retail_price: newPrice,
                wholesale_price: newWho,
                stock_qty: p.current_stock || 100,
                status: "Available",
                is_available: true
              });
              renderCurrentView();
            }
          } catch (err) {
            console.log("SSE price_update parse notice:", err);
          }
        });
        es.addEventListener("stock_update", (e) => {
          try {
            const p = JSON.parse(e.data);
            console.log("⚡ [SSE] Customer Website received live stock update:", p);
            const code = (p.code || p.id || "").toLowerCase();
            const newStk = parseInt(p.current_stock !== undefined ? p.current_stock : p.stock_qty);
            const idx = productsData.findIndex(x => (x.code || x.id || x.doc_id || "").toLowerCase() === code);
            if (idx !== -1 && !isNaN(newStk)) {
              productsData[idx].stock_qty = newStk;
              productsData[idx].status = newStk > 0 ? "Available" : "Not Available";
              renderCurrentView();
              if (typeof showSyncToast === 'function') {
                showSyncToast(`⚡ Stock Updated: ${productsData[idx].name || code} is now ${newStk} units!`);
              }
            }
          } catch (err) {
            console.log("SSE stock_update parse notice:", err);
          }
        });
        es.addEventListener("company_update", (e) => {
          try {
            const comp = JSON.parse(e.data);
            console.log("⚡ [SSE] Customer Website received live company update:", comp);
            applyCompanyDataToDOM(comp);
            if (typeof showSyncToast === 'function') {
              showSyncToast(`⚡ Business info & WhatsApp updated: ${comp.whatsapp || comp.phone}`);
            }
          } catch (err) {
            console.log("SSE company_update parse notice:", err);
          }
        });
        es.onerror = () => {
          es.close();
          window.websiteSseAttached = false;
        };
      } catch (e) {
        console.log("SSE website init notice:", e);
      }
    }
  }

  // 1. Listen Live on Firestore collection 'products'
  if (firestoreDb && !websiteProductsRealtimeAttached) {
    try {
      firestoreDb.collection("products").onSnapshot(snapshot => {
        if (!snapshot.empty) {
          const firestoreList = [];
          snapshot.forEach(doc => {
            firestoreList.push({ id: doc.id, doc_id: doc.id, code: doc.id, ...doc.data() });
          });

          const synced = mapToProductList(firestoreList, "FIREBASE_FIRESTORE");
          if (synced.length > 0) {
            synced.forEach(sp => {
              const sCode = (sp.code || sp.id || sp.doc_id || "").toLowerCase();
              const idx = productsData.findIndex(p => (p.code || p.id || p.doc_id || "").toLowerCase() === sCode);
              if (idx !== -1) {
                productsData[idx] = { ...productsData[idx], ...sp };
              } else {
                productsData.push(sp);
              }
            });

            updateCartPrices();
            renderCurrentView();

            const dbStatusBadge = document.getElementById("db-status-badge");
            if (dbStatusBadge) {
              dbStatusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span>Synced Live (${productsData.length} Items)</span>`;
            }
          }
        }
      }, fsErr => {
        console.log("Firestore products live notice:", fsErr.message);
      });
    } catch (fsErr) {
      console.log("Firestore attach notice:", fsErr);
    }
  }

  // 2. Realtime Database Real-Time Listener on 'products'
  if (realtimeDb && !websiteProductsRealtimeAttached) {
    try {
      realtimeDb.ref("products").on("value", snapshot => {
        const val = snapshot.val();
        if (val) {
          const list = Array.isArray(val) ? val : Object.keys(val).map(k => ({ id: k, doc_id: k, code: k, ...val[k] }));
          const synced = mapToProductList(list, "FIREBASE_RTDB");
          if (synced.length > 0) {
            synced.forEach(sp => {
              const sCode = (sp.code || sp.id || sp.doc_id || "").toLowerCase();
              const idx = productsData.findIndex(p => (p.code || p.id || p.doc_id || "").toLowerCase() === sCode);
              if (idx !== -1) {
                productsData[idx] = { ...productsData[idx], ...sp };
              } else {
                productsData.push(sp);
              }
            });

            updateCartPrices();
            renderCurrentView();

            const dbStatusBadge = document.getElementById("db-status-badge");
            if (dbStatusBadge) {
              dbStatusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span>Synced Live (${productsData.length} Items)</span>`;
            }
          }
        }
      }, rtdbErr => {
        console.log("RTDB products live notice:", rtdbErr.message);
      });
    } catch (rtdbErr) {
      console.log("RTDB attach notice:", rtdbErr);
    }
  }

  // 3. Direct Firestore REST query fallback: guaranteed to fetch on every page load & reload
  try {
    const fsQueryUrl = `${FIRESTORE_REST_BASE}:runQuery?key=${FIREBASE_API_KEY}`;
    const res = await fetch(fsQueryUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: "products" }]
        }
      })
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        const restList = [];
        data.forEach(row => {
          const doc = row.document;
          if (doc && doc.fields) {
            const docId = doc.name.split("/").pop();
            const item = { id: docId, code: docId, doc_id: docId };
            for (const key in doc.fields) {
              const valObj = doc.fields[key];
              if (valObj.stringValue !== undefined) item[key] = valObj.stringValue;
              else if (valObj.doubleValue !== undefined) item[key] = parseFloat(valObj.doubleValue);
              else if (valObj.integerValue !== undefined) item[key] = parseInt(valObj.integerValue);
              else if (valObj.booleanValue !== undefined) item[key] = valObj.booleanValue;
              else if (valObj.nullValue !== undefined) item[key] = null;
            }
            restList.push(item);
          }
        });

        const synced = mapToProductList(restList, "FIREBASE_FIRESTORE_REST");
        if (synced.length > 0) {
          synced.forEach(sp => {
            const sCode = (sp.code || sp.id || sp.doc_id || "").toLowerCase();
            const idx = productsData.findIndex(p => (p.code || p.id || p.doc_id || "").toLowerCase() === sCode);
            if (idx !== -1) {
              productsData[idx] = { ...productsData[idx], ...sp };
            } else {
              productsData.push(sp);
            }
          });
          updateCartPrices();
          renderCurrentView();
          const dbStatusBadge = document.getElementById("db-status-badge");
          if (dbStatusBadge) {
            dbStatusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span>Synced Live (${productsData.length} Items)</span>`;
          }
        }
      }
    }
  } catch (restErr) {
    console.log("Firestore REST catalog sync notice:", restErr);
  }

  websiteProductsRealtimeAttached = true;
  renderCurrentView();

  // Periodic automatic sync with CEO Mobile App updates (1-second high frequency)
  if (!window._websiteAutoSyncInterval) {
    window._websiteAutoSyncInterval = setInterval(() => {
      loadProductsCatalog();
    }, 1000);
  }
}

// --- Filter & Search Logic ---
function getFilteredProducts() {
  return productsData.filter(p => {
    if (currentCategoryFilter !== 'ALL') {
      if (currentCategoryFilter === 'FEEDS' && p.category !== 'FEEDS' && p.category !== 'BYPRODUCTS' && p.category !== 'BY_PRODUCT') return false;
      if (currentCategoryFilter === 'OILS' && p.category !== 'OILS') return false;
      if (currentCategoryFilter === 'MILLETS' && p.category !== 'MILLETS') return false;
      if (currentCategoryFilter === 'GRAINS_RICE' && p.category !== 'GRAINS_RICE' && p.category !== 'RICE' && p.category !== 'GRAINS') return false;
      if (currentCategoryFilter === 'MASALA' && p.category !== 'MASALA' && p.category !== 'MASALAS') return false;
      if (currentCategoryFilter === 'BYPRODUCTS' && p.category !== 'BYPRODUCTS' && p.category !== 'BY_PRODUCT') return false;
    }
    
    if (currentSearchQuery.trim() !== '') {
      const q = currentSearchQuery.toLowerCase();
      const n = (p.name || '').toLowerCase();
      const b = (p.brand || '').toLowerCase();
      const code = (p.code || '').toLowerCase();
      return n.includes(q) || b.includes(q) || code.includes(q);
    }
    return true;
  });
}

function filterCategory(cat, btn) {
  currentCategoryFilter = cat;
  
  // Update button visual states
  const pills = document.querySelectorAll('#category-pills button');
  pills.forEach(b => {
    b.className = "cat-pill px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0a192f] text-slate-300 hover:text-white border border-blue-900 transition whitespace-nowrap cursor-pointer";
  });

  if (btn) {
    btn.className = "cat-pill active px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-amber-500 text-slate-950 transition shadow-md whitespace-nowrap cursor-pointer";
  }

  renderCurrentView();
}

function searchProducts(query) {
  currentSearchQuery = query || '';
  renderCurrentView();
}

function renderCurrentView() {
  renderProductsGrid();
}

// --- Render Products Grid ---
function renderProductsGrid() {
  const container = document.getElementById("products-grid");
  const countLabel = document.getElementById("products-count-label");
  if (!container) return;

  const filtered = getFilteredProducts();

  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} of ${productsData.length} live products`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center text-slate-400">
        <i data-lucide="package-search" class="w-12 h-12 mx-auto text-amber-500 mb-3"></i>
        <p class="text-lg font-bold text-white">No products found</p>
        <p class="text-xs text-slate-400 mt-1">Try changing your search term or category filter.</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  container.innerHTML = filtered.map(p => {
    const displayUom = p.uom || 'Unit';
    const productImg = p.image || "products/rkg_special_feed_50kg.png";
    const brandName = p.brand || "Suyambu";
    const isAvailable = p.stock_qty > 0;
    const isLowStock = p.stock_qty > 0 && p.stock_qty <= 15;

    return `
      <div class="card-navy-glass rounded-2xl overflow-hidden flex flex-col justify-between transition duration-300 border border-blue-900/60 shadow-xl group">
        
        <!-- Product Image & Badges -->
        <div class="relative bg-slate-900/90 aspect-square overflow-hidden flex items-center justify-center p-3 border-b border-blue-950">
          <img src="${productImg}" onerror="this.src='products/rkg_special_feed_50kg.png'" alt="${cleanEnglishText(p.name)}" class="w-full h-full object-contain group-hover:scale-105 transition duration-500">
          
          <!-- Category & Brand Badge -->
          <div class="absolute top-2.5 left-2.5 flex flex-col gap-1">
            <span class="px-2 py-0.5 rounded-md bg-slate-950/90 border border-amber-400/40 text-[10px] font-black uppercase tracking-wide text-amber-300">
              ${brandName}
            </span>
          </div>

          <!-- Live Stock Badge (Firebase Connected) -->
          <div class="absolute top-2.5 right-2.5">
            ${isAvailable ? `
              <span class="px-2.5 py-1 rounded-full ${isLowStock ? 'bg-amber-950/90 border-amber-500 text-amber-300' : 'bg-emerald-950/90 border-emerald-500 text-emerald-300'} border text-[10px] font-extrabold flex items-center gap-1 shadow-md">
                <span class="w-1.5 h-1.5 rounded-full ${isLowStock ? 'bg-amber-400' : 'bg-emerald-400'} animate-pulse"></span>
                <span>${p.stock_qty} in Stock</span>
              </span>
            ` : `
              <span class="px-2.5 py-1 rounded-full bg-rose-950/90 border border-rose-500 text-rose-300 text-[10px] font-extrabold flex items-center gap-1 shadow-md">
                <span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                <span>Restocking</span>
              </span>
            `}
          </div>
        </div>

        <!-- Product Details -->
        <div class="p-4.5 flex-1 flex flex-col justify-between space-y-3">
          
          <div>
            <div class="text-[11px] font-mono text-blue-300 font-bold uppercase tracking-wider">${displayUom}</div>
            <h3 class="font-bold text-sm text-white line-clamp-2 mt-0.5 group-hover:text-amber-300 transition">
              ${p.name}
            </h3>
          </div>

          <!-- Pricing Row -->
          <div class="bg-slate-900/80 p-2.5 rounded-xl border border-blue-900/50 flex items-center justify-between">
            <div>
              <div class="text-[10px] text-slate-400 font-medium">Mill Retail Rate</div>
              <div class="font-mono font-black text-amber-400 text-base">₹${p.price}</div>
            </div>
            <div class="text-right">
              <div class="text-[10px] text-slate-400 font-medium">Wholesale</div>
              <div class="font-mono font-bold text-blue-300 text-xs">₹${p.wholesale_price}</div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button onclick="addToInquiryCart('${p.id}')" class="py-2.5 px-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-1.5 cursor-pointer">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              <span>Add to Cart</span>
            </button>

            <button onclick="openQuickViewModal('${p.id}')" class="py-2.5 px-2 rounded-xl bg-[#0f2444] hover:bg-[#1e3a8a] text-blue-200 hover:text-white border border-blue-700 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>Details</span>
            </button>
          </div>

        </div>

      </div>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

// --- WhatsApp Multi-Item Inquiry Cart System ---
function addToInquiryCart(productId) {
  const p = productsData.find(x => x.id === productId);
  if (!p) return;

  const existing = inquiryCart.find(x => x.id === productId);
  if (existing) {
    if (existing.qty < p.stock_qty) {
      existing.qty += 1;
    } else {
      showSyncToast(`Maximum available stock reached (${p.stock_qty} units).`);
    }
  } else {
    inquiryCart.push({
      id: p.id,
      name: p.name,
      price: p.price,
      uom: p.uom,
      image: p.image,
      stock_qty: p.stock_qty,
      qty: 1
    });
  }

  saveCart();
  renderCartDrawer();
  toggleCartDrawer(true);
}

function updateCartQty(productId, delta) {
  const item = inquiryCart.find(x => x.id === productId);
  if (!item) return;

  const newQty = item.qty + delta;
  if (newQty <= 0) {
    inquiryCart = inquiryCart.filter(x => x.id !== productId);
  } else if (newQty <= item.stock_qty) {
    item.qty = newQty;
  } else {
    showSyncToast(`Cannot exceed current available stock of ${item.stock_qty} units.`);
  }

  saveCart();
  renderCartDrawer();
}

function saveCart() {
  localStorage.setItem("rkg_inquiry_cart", JSON.stringify(inquiryCart));
  updateCartBadge();
}

function updateCartBadge() {
  const countBadge = document.getElementById("cart-count-badge");
  const totalItems = inquiryCart.reduce((sum, item) => sum + item.qty, 0);
  if (countBadge) {
    countBadge.textContent = totalItems;
  }
}

function toggleCartDrawer(forceOpen = null) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-drawer-backdrop");
  if (!drawer || !backdrop) return;

  const isOpen = !drawer.classList.contains("translate-x-full");
  const shouldOpen = forceOpen !== null ? forceOpen : !isOpen;

  if (shouldOpen) {
    backdrop.classList.remove("hidden");
    drawer.classList.remove("translate-x-full");
    document.body.classList.add("overflow-hidden");
  } else {
    drawer.classList.add("translate-x-full");
    backdrop.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }
}

function renderCartDrawer() {
  updateCartBadge();
  const container = document.getElementById("cart-items-container");
  const subtotalEl = document.getElementById("cart-subtotal-val");
  if (!container) return;

  if (inquiryCart.length === 0) {
    container.innerHTML = `
      <div class="py-16 text-center text-slate-400 space-y-3">
        <i data-lucide="shopping-bag" class="w-12 h-12 mx-auto text-amber-500"></i>
        <p class="text-sm font-bold text-white">Your Cart is Empty</p>
        <p class="text-xs text-slate-400">Add feeds, pure oils, or grains from the catalog.</p>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = "₹0";
    if (window.lucide) lucide.createIcons();
    return;
  }

  let subtotal = 0;
  container.innerHTML = inquiryCart.map(item => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    return `
      <div class="bg-slate-900/90 border border-blue-900/60 p-3.5 rounded-2xl flex items-center gap-3">
        <img src="${item.image}" onerror="this.src='products/rkg_special_feed_50kg.png'" class="w-12 h-12 rounded-xl object-contain bg-slate-950 p-1 border border-blue-950 flex-shrink-0">
        
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-bold text-white truncate">${item.name}</h4>
          <div class="text-[11px] font-mono text-amber-400 font-bold mt-0.5">₹${item.price} &bull; <span class="text-slate-400">${item.uom}</span></div>
        </div>

        <div class="flex items-center gap-1.5 bg-slate-950 px-2 py-1 rounded-xl border border-blue-900">
          <button onclick="updateCartQty('${item.id}', -1)" class="w-5 h-5 flex items-center justify-center text-slate-300 hover:text-amber-400 font-black text-xs cursor-pointer">-</button>
          <span class="font-mono text-xs font-black text-white px-1.5">${item.qty}</span>
          <button onclick="updateCartQty('${item.id}', 1)" class="w-5 h-5 flex items-center justify-center text-slate-300 hover:text-amber-400 font-black text-xs cursor-pointer">+</button>
        </div>
      </div>
    `;
  }).join('');

  if (subtotalEl) {
    subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  }

  if (window.lucide) lucide.createIcons();
}

async function sendCartToWhatsApp() {
  if (inquiryCart.length === 0) {
    alert("Please add at least one product to your cart.");
    return;
  }

  const nameInput = document.getElementById("cart-customer-name");
  const phoneInput = document.getElementById("cart-customer-phone");
  const addrInput = document.getElementById("cart-customer-address");

  const name = nameInput ? nameInput.value.trim() : "";
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const address = addrInput ? addrInput.value.trim() : "";

  if (!name) {
    alert("Please enter your name for order dispatch.");
    if (nameInput) nameInput.focus();
    return;
  }

  const cleanPhoneDigits = phone.replace(/\D/g, '');
  if (!phone || cleanPhoneDigits.length < 10) {
    alert("Please enter your valid 10-digit mobile number so our team can dispatch your order and send live tracking updates to your WhatsApp.");
    if (phoneInput) phoneInput.focus();
    return;
  }

  let totalAmount = 0;
  let itemsSummary = inquiryCart.map((item, idx) => {
    const itemTotal = item.price * item.qty;
    totalAmount += itemTotal;
    return `${idx + 1}. *${item.name}*\n   Qty: ${item.qty} ${item.uom} @ ₹${item.price} = ₹${itemTotal.toLocaleString('en-IN')}`;
  }).join("\n\n");

  const now = new Date();
  const dateCode = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randSeq = Math.floor(100 + Math.random() * 900);
  const requestId = `ORD-WEB-${dateCode}-${randSeq}`;
  const ipSerial = `IP-SER-${Math.floor(10000 + Math.random() * 90000)}`;

  // Construct Firebase Order Record
  const productCodesList = inquiryCart.map(i => `${i.id || i.code || 'item'}: ${i.qty}`).join(", ");
  const formattedClientPhone = cleanPhoneDigits.length === 10 
    ? `+91 ${cleanPhoneDigits.slice(0, 5)} ${cleanPhoneDigits.slice(5)}`
    : (cleanPhoneDigits.startsWith('91') && cleanPhoneDigits.length === 12 
        ? `+91 ${cleanPhoneDigits.slice(2, 7)} ${cleanPhoneDigits.slice(7)}` 
        : phone);

  const orderRecord = {
    request_id: requestId,
    client_name: name,
    client_mobile: formattedClientPhone,
    delivery_location: address || "Direct Dispatch",
    mode_of_order: "Website Order Cart",
    items_ordered: productCodesList,
    product_codes: inquiryCart.map(i => i.id || i.code || 'item').join(", "),
    total_quantity: inquiryCart.reduce((sum, i) => sum + (parseInt(i.qty) || 1), 0),
    total_amount: totalAmount,
    mode_of_payment: "UPI / Cash on Delivery",
    payment_status: "Pending Verification",
    order_status: "Order Received",
    ip_serial_number: ipSerial,
    timestamp: now.toISOString(),
    created_at: now.toISOString(),
    channel: "RKG_Customer_Website"
  };

  // 1. Universal Local Hub Sync (Instant sub-10ms arrival in CEO Mobile App when running locally)
  if (IS_LOCAL_ENV) {
    try {
      const apiBase = (window.location.origin && window.location.origin.startsWith("http")) 
        ? window.location.origin 
        : "http://localhost:8080";
      const hubOrderRes = await fetch(`${apiBase}/api/orders/new`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderRecord)
      });
      if (hubOrderRes.ok) {
        console.log("⚡ [Universal Hub] Order dispatched & intimated to CEO Mobile App:", requestId);
      }
    } catch (hubErr) {
      console.log("Local hub order sync notice:", hubErr);
    }
  }

  // 2. Direct Firestore REST Sync (Guaranteed Cloud Link to CEO Mobile App)
  try {
    await syncDocToFirestoreREST("client_order_data", requestId, orderRecord);
  } catch (restErr) {
    console.log("Firestore REST order sync notice:", restErr);
  }

  // 3. Client SDK Firestore Sync
  if (firestoreDb) {
    try {
      firestoreDb.collection("client_order_data").doc(requestId).set(orderRecord, { merge: true });
      console.log("⚡ [Firestore SDK] Order synced:", requestId);
    } catch (fsErr) {
      console.log("Firestore order sync notice:", fsErr);
    }
  }

  // 4. Client Realtime Database Sync (fallback if active)
  if (realtimeDb) {
    try {
      realtimeDb.ref(`client_order_data/${requestId}`).set(orderRecord);
    } catch (rtdbErr) {
      console.log("RTDB order sync notice:", rtdbErr);
    }
  }

  let msg = `*RKG SUYAMBU - CLIENT ORDER INQUIRY*\n`;
  msg += `------------------------------------\n`;
  msg += `*Order Ref:* ${requestId}\n`;
  msg += `*Customer:* ${name}\n`;
  if (phone) msg += `*Contact:* ${phone}\n`;
  if (address) msg += `*Delivery Location:* ${address}\n`;
  msg += `------------------------------------\n`;
  msg += `*ORDER ITEMS:*\n\n${itemsSummary}\n\n`;
  msg += `------------------------------------\n`;
  msg += `*ESTIMATED SUBTOTAL:* ₹${totalAmount.toLocaleString('en-IN')}\n`;
  msg += `------------------------------------\n`;
  msg += `_Sent via RKG Suyambu Official Website Order Desk_`;

  const encodedMsg = encodeURIComponent(msg);
  const cleanWa = (COMPANY_INFO.whatsapp_number || "919442524147").replace(/\D/g, '');
  
  // Use universal WhatsApp endpoint that properly handles Desktop App and Web
  const waUrl = `https://api.whatsapp.com/send?phone=${cleanWa}&text=${encodedMsg}`;
  window.open(waUrl, '_blank');

  if (typeof showSyncToast === 'function') {
    showSyncToast(`✅ Order ${requestId} received! Reflected live in CEO Mobile Control.`);
  }
}

// --- Quick View Modal ---
function openQuickViewModal(productId) {
  const p = productsData.find(x => x.id === productId);
  if (!p) return;

  const modal = document.getElementById("quickview-modal");
  const content = document.getElementById("quickview-content");
  if (!modal || !content) return;

  const productImg = p.image || "products/rkg_special_feed_50kg.png";

  content.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
      <div class="bg-slate-950 p-4 rounded-2xl border border-blue-900 flex items-center justify-center">
        <img src="${productImg}" onerror="this.src='products/rkg_special_feed_50kg.png'" alt="${cleanEnglishText(p.name)}" class="max-h-56 object-contain">
      </div>
      <div class="space-y-3">
        <span class="px-2.5 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-[10px] font-black uppercase tracking-wider text-amber-400">
          ${p.brand} &bull; ${p.category}
        </span>
        <h3 class="text-lg font-black text-white">${p.name}</h3>
        <p class="text-xs text-slate-300 leading-relaxed">${p.description}</p>
        
        <div class="bg-slate-900 p-3 rounded-xl border border-blue-900 flex justify-between items-center text-xs">
          <div>
            <div class="text-slate-400 text-[10px]">Retail Price:</div>
            <div class="font-mono font-black text-amber-400 text-base">₹${p.price}</div>
          </div>
          <div class="text-right">
            <div class="text-slate-400 text-[10px]">Wholesale / Bulk:</div>
            <div class="font-mono font-bold text-blue-300 text-sm">₹${p.wholesale_price}</div>
          </div>
        </div>

        <div class="text-[11px] text-emerald-400 font-bold flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Live Stock: ${p.stock_qty} ${p.uom} available</span>
        </div>

        <div class="pt-2 flex gap-2">
          <button onclick="addToInquiryCart('${p.id}'); closeQuickViewModal();" class="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2 cursor-pointer">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  if (window.lucide) lucide.createIcons();
}

function closeQuickViewModal() {
  const modal = document.getElementById("quickview-modal");
  if (modal) modal.classList.add("hidden");
}

// --- Footer Inquiry Form Handlers ---
function submitFooterInquiryToWhatsApp(e) {
  e.preventDefault();
  const name = document.getElementById("inq-fullname")?.value.trim() || "";
  const phone = document.getElementById("inq-phone")?.value.trim() || "";
  const purpose = document.getElementById("inq-purpose")?.value || "";
  const message = document.getElementById("inq-message")?.value.trim() || "";

  let text = `*RKG SUYAMBU - DIRECT MILL INQUIRY*\n`;
  text += `------------------------------------\n`;
  text += `*Full Name:* ${name}\n`;
  text += `*Phone:* ${phone}\n`;
  text += `*Requirement:* ${purpose}\n`;
  if (message) text += `*Details:* ${message}\n`;
  text += `------------------------------------\n`;
  text += `_Sent via RKG Suyambu Website Contact Desk_`;

  const cleanWa = (COMPANY_INFO.whatsapp_number || "919442524147").replace(/\D/g, '');
  const url = `https://api.whatsapp.com/send?phone=${cleanWa}&text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

function promptCancelFooterInquiry() {
  const modal = document.getElementById("cancel-confirm-modal");
  if (modal) modal.classList.remove("hidden");
}

function closeCancelConfirmModal() {
  const modal = document.getElementById("cancel-confirm-modal");
  if (modal) modal.classList.add("hidden");
}

function confirmCancelFooterInquiry() {
  const form = document.getElementById("footer-inquiry-form");
  if (form) form.reset();
  closeCancelConfirmModal();
}

// --- Initialize On Window Load ---
function initWebsite() {
  loadProductsCatalog();
  loadCompanyInfoFromFirebase();
  renderCartDrawer();
  renderCurrentView();
  if (window.lucide) lucide.createIcons();
}

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", initWebsite);
} else {
  initWebsite();
}
window.addEventListener("load", initWebsite);


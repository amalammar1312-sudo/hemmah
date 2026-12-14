// رفع البيانات الأولية إلى Firestore (مرة واحدة).
// 1) Firebase Console > Project settings > Service accounts > Generate new private key
// 2) احفظ الملف باسم serviceAccountKey.json بجذر المشروع (مستثنى من Git)
// 3) npm run seed
import { readFileSync } from 'node:fs';
import admin from 'firebase-admin';
import { menuItems, matches } from '../src/data/mock.js';
import { products } from '../src/data/products.js';
import { plans } from '../src/data/plans.js';

const key = JSON.parse(readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS || './serviceAccountKey.json', 'utf8'));
admin.initializeApp({ credential: admin.credential.cert(key) });
const db = admin.firestore();
const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

async function seed(name, items) {
  const batch = db.batch();
  items.forEach((item, i) => {
    const { id, ...rest } = item;
    batch.set(db.collection(name).doc(String(id ?? i + 1)), { ...rest, order: i });
  });
  await batch.commit();
  console.log(`✓ ${name}: ${items.length}`);
}

const achievements = readJson('../public/data/achievements.json');
await seed('menu', menuItems);
await seed('matches', matches);
await seed('fields', readJson('../public/data/fields.json'));
await seed('trophies', achievements.trophies);
await seed('upcomingMatches', achievements.upcoming);
await seed('results', achievements.results);
await seed('products', products);
await seed('plans', plans);

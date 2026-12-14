import { addDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase.js';
import { menuItems, matches } from '../data/mock.js';
import { products as productsLocal } from '../data/products.js';
import { plans as plansLocal } from '../data/plans.js';

/**
 * طبقة الاتصال بالبيانات (Firebase Firestore).
 * إذا لم تُضبط إعدادات Firebase، أو كانت المجموعة فارغة، نستخدم البيانات المحلية
 * مع تأخير بسيط لمحاكاة الشبكة.
 */
const delay = (data, ms = 400) => new Promise((resolve) => setTimeout(() => resolve(data), ms));

// الاحتياطي ممكن يكون قيمة أو دالة ترجع Promise (مثلاً قراءة ملف JSON محلي)
const resolveFallback = (fallback) => (typeof fallback === 'function' ? fallback() : delay(fallback));

async function readCollection(name, fallback) {
  if (!db) return resolveFallback(fallback);
  const snapshot = await getDocs(collection(db, name));
  if (snapshot.empty) return resolveFallback(fallback);
  const docs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  return docs.some((d) => d.order != null) ? docs.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : docs;
}

async function writeDocument(name, payload) {
  if (!db) return delay({ ok: true });
  const ref = await addDoc(collection(db, name), { ...payload, createdAt: serverTimestamp() });
  return { ok: true, id: ref.id };
}

export const getMenu = () => readCollection('menu', menuItems);
export const getMatches = () => readCollection('matches', matches);
export const sendMessage = (payload) => writeDocument('messages', payload);
export const sendOrder = (payload) => writeDocument('orders', payload);

// كتابة عامة لأي مجموعة (تستخدمها صفحات التسجيل والمتجر)
export const saveDoc = writeDocument;

const loadJson = (url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error('تعذر تحميل البيانات');
    return res.json();
  });
let achievementsJson;
const localAchievements = () => (achievementsJson ??= loadJson('/data/achievements.json'));

// صفحات roua
export const getFields = () => readCollection('fields', () => loadJson('/data/fields.json'));
export const getAchievements = async () => {
  const [trophies, upcoming, results] = await Promise.all([
    readCollection('trophies', () => localAchievements().then((d) => d.trophies)),
    readCollection('upcomingMatches', () => localAchievements().then((d) => d.upcoming)),
    readCollection('results', () => localAchievements().then((d) => d.results)),
  ]);
  return { trophies, upcoming, results };
};

// صفحات zena
export const getProducts = () => readCollection('products', productsLocal);
export const getPlans = () => readCollection('plans', plansLocal);

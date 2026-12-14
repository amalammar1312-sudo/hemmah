import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore'
import { auth, db } from './firebase'

const KEY = 'hemmah_bookings'

const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? [] } catch { return [] }
}
const toMinutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
const delay = (ms) => new Promise((r) => setTimeout(r, ms))

async function createLocalBooking(booking) {
  await delay(600)
  const start = toMinutes(booking.time)
  const end = start + Number(booking.duration) * 60
  const clash = read().some((b) => {
    const s = toMinutes(b.time)
    const e = s + Number(b.duration) * 60
    return b.fieldId === booking.fieldId && b.date === booking.date && start < e && s < end
  })
  if (clash) throw new Error('هذا الموعد محجوز مسبقاً، اختر وقتاً آخر.')

  const saved = { ...booking, id: Date.now(), createdAt: new Date().toISOString() }
  localStorage.setItem(KEY, JSON.stringify([...read(), saved]))
  return saved
}

const CLASH = 'هذا الموعد محجوز مسبقاً، اختر وقتاً آخر.'

/**
 * حجز في Firestore: نكتب الحجز + خانات الوقت (كل نصف ساعة) بعملية واحدة.
 * اسم مستند الخانة = الملعب_التاريخ_الرقم، فإذا الخانة محجوزة تفشل العملية كلها.
 */
export async function createBooking(booking) {
  if (!db) return createLocalBooking(booking)
  const user = auth?.currentUser
  if (!user) throw new Error('سجّل الدخول أولاً لإتمام الحجز.')

  const first = toMinutes(booking.time) / 30
  const slots = Number(booking.duration) * 2
  const batch = writeBatch(db)
  const bookingRef = doc(collection(db, 'bookings'))
  batch.set(bookingRef, {
    fieldId: booking.fieldId, fieldName: booking.fieldName, date: booking.date,
    time: booking.time, timeLabel: booking.timeLabel, duration: Number(booking.duration),
    players: Number(booking.players), name: booking.name.trim(), phone: booking.phone.trim(),
    total: booking.total, userId: user.uid, createdAt: serverTimestamp(),
  })
  for (let i = 0; i < slots; i += 1) {
    const unit = first + i
    batch.set(doc(db, 'bookedSlots', `${booking.fieldId}_${booking.date}_${unit}`), { fieldId: booking.fieldId, date: booking.date, unit })
  }
  try {
    await batch.commit()
  } catch (err) {
    throw new Error(err.code === 'permission-denied' ? CLASH : 'تعذر إتمام الحجز، جرّب مرة ثانية.')
  }
  return { ...booking, id: bookingRef.id }
}

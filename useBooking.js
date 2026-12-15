import { useMemo, useState } from 'react'
import { createBooking } from '../services/bookingsApi'

export const today = () => new Date().toLocaleDateString('en-CA')
export const TIMES = [
  { v: '17:00', l: '05:00 مساءً' }, { v: '18:30', l: '06:30 مساءً' }, { v: '20:00', l: '08:00 مساءً' },
  { v: '21:30', l: '09:30 مساءً' }, { v: '23:00', l: '11:00 مساءً' },
]
export const DURATIONS = [{ v: '1', l: 'ساعة واحدة' }, { v: '2', l: 'ساعتان' }, { v: '3', l: '3 ساعات' }]

const makeInitial = () => ({ fieldId: '', date: today(), time: '20:00', duration: '2', players: '14', name: '', phone: '' })

function validate(form) {
  const e = {}
  if (!form.fieldId) e.fieldId = 'اختر الملعب'
  if (!form.date) e.date = 'اختر التاريخ'
  else if (form.date < today()) e.date = 'لا يمكن الحجز في تاريخ سابق'
  const [h, m] = form.time.split(':').map(Number)
  if (h * 60 + m + Number(form.duration) * 60 > 24 * 60) e.duration = 'الحجز يتجاوز ساعات العمل (حتى 12:00 ص)'
  const players = Number(form.players)
  if (!Number.isInteger(players) || players < 6 || players > 24) e.players = 'عدد اللاعبين بين 6 و24'
  if (form.name.trim().length < 3) e.name = 'يرجى إدخال اسم المسؤول (3 أحرف على الأقل)'
  if (!/^\+?[0-9\s-]{9,15}$/.test(form.phone.trim())) e.phone = 'يرجى إدخال رقم هاتف صحيح'
  return e
}

export default function useBooking(fields) {
  const [raw, setRaw] = useState(makeInitial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [confirmed, setConfirmed] = useState(null)
  const form = { ...raw, fieldId: raw.fieldId || fields[0]?.id || '' }
  const field = useMemo(() => fields.find((f) => f.id === form.fieldId) ?? null, [fields, form.fieldId])
  const total = field ? field.price * Number(form.duration) : 0

  const update = (name, value) => {
    setRaw((p) => ({ ...p, [name]: value }))
    setErrors((p) => ({ ...p, [name]: undefined }))
    if (status === 'error') setStatus('idle')
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('submitting')
    try {
      const timeLabel = TIMES.find((t) => t.v === form.time)?.l ?? form.time
      const saved = await createBooking({ ...form, fieldName: field.name, total, timeLabel })
      setConfirmed(saved)
      setStatus('success')
    } catch (err) {
      setMessage(err.message)
      setStatus('error')
    }
  }

  const reset = () => { setRaw(makeInitial()); setErrors({}); setConfirmed(null); setStatus('idle') }

  return { form, errors, status, message, confirmed, field, total, update, submit, reset }
}

export const buildOrderMessage = (v, items, total) =>
  [
    'طلب جديد من كافتيريا همة',
    `الاسم: ${v.name}`,
    ...items.map((i) => `- ${i.name} × ${i.qty} = ${i.price * i.qty} شيكل`),
    `الإجمالي: ${total} شيكل`,
    v.note && `ملاحظات: ${v.note}`,
  ].filter(Boolean).join('\n');

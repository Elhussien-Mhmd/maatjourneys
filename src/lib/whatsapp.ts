import type { Locale } from './i18n';
import type { VehicleType } from './pricing';

export interface WhatsAppBookingPayload {
  phone: string;
  lang: Locale;
  itemLabel: string;
  date: string;
  passengers: number;
  vehicle: VehicleType;
  roundTrip?: boolean;
  withGuide?: boolean;
  estimatedPrice: string;
  travelerName?: string;
  notes?: string;
}

const TEMPLATES: Record<
  Locale,
  (p: WhatsAppBookingPayload, vehicleName: string) => string
> = {
  en: (p, v) =>
    `Hello Maat Journeys! I'd like to book: ${p.itemLabel}\nDate: ${p.date}\nPassengers: ${p.passengers}\nVehicle: ${v}${p.roundTrip ? ' (Round trip)' : ''}${p.withGuide ? ' + Local Guide' : ''}\nEstimated price: ${p.estimatedPrice}${p.travelerName ? `\nName: ${p.travelerName}` : ''}${p.notes ? `\nNotes: ${p.notes}` : ''}`,
  ar: (p, v) =>
    `مرحباً رحلات ماعت! أود حجز: ${p.itemLabel}\nالتاريخ: ${p.date}\nعدد المسافرين: ${p.passengers}\nالمركبة: ${v}${p.roundTrip ? ' (ذهاب وعودة)' : ''}${p.withGuide ? ' + مرشد سياحي' : ''}\nالسعر التقديري: ${p.estimatedPrice}${p.travelerName ? `\nالاسم: ${p.travelerName}` : ''}${p.notes ? `\nملاحظات: ${p.notes}` : ''}`,
  fr: (p, v) =>
    `Bonjour Maat Journeys ! Je souhaite réserver : ${p.itemLabel}\nDate : ${p.date}\nPassagers : ${p.passengers}\nVéhicule : ${v}${p.roundTrip ? ' (Aller-retour)' : ''}${p.withGuide ? ' + Guide local' : ''}\nPrix estimé : ${p.estimatedPrice}${p.travelerName ? `\nNom : ${p.travelerName}` : ''}${p.notes ? `\nNotes : ${p.notes}` : ''}`,
  de: (p, v) =>
    `Hallo Maat Journeys! Ich möchte buchen: ${p.itemLabel}\nDatum: ${p.date}\nPersonen: ${p.passengers}\nFahrzeug: ${v}${p.roundTrip ? ' (Hin- und Rückfahrt)' : ''}${p.withGuide ? ' + Lokaler Guide' : ''}\nGeschätzter Preis: ${p.estimatedPrice}${p.travelerName ? `\nName: ${p.travelerName}` : ''}${p.notes ? `\nHinweise: ${p.notes}` : ''}`,
  es: (p, v) =>
    `¡Hola Maat Journeys! Quiero reservar: ${p.itemLabel}\nFecha: ${p.date}\nPasajeros: ${p.passengers}\nVehículo: ${v}${p.roundTrip ? ' (Ida y vuelta)' : ''}${p.withGuide ? ' + Guía local' : ''}\nPrecio estimado: ${p.estimatedPrice}${p.travelerName ? `\nNombre: ${p.travelerName}` : ''}${p.notes ? `\nNotas: ${p.notes}` : ''}`,
  it: (p, v) =>
    `Ciao Maat Journeys! Vorrei prenotare: ${p.itemLabel}\nData: ${p.date}\nPasseggeri: ${p.passengers}\nVeicolo: ${v}${p.roundTrip ? ' (Andata e ritorno)' : ''}${p.withGuide ? ' + Guida locale' : ''}\nPrezzo stimato: ${p.estimatedPrice}${p.travelerName ? `\nNome: ${p.travelerName}` : ''}${p.notes ? `\nNote: ${p.notes}` : ''}`,
  ru: (p, v) =>
    `Здравствуйте, Maat Journeys! Хочу забронировать: ${p.itemLabel}\nДата: ${p.date}\nПассажиры: ${p.passengers}\nТранспорт: ${v}${p.roundTrip ? ' (Туда и обратно)' : ''}${p.withGuide ? ' + Местный гид' : ''}\nОриентировочная цена: ${p.estimatedPrice}${p.travelerName ? `\nИмя: ${p.travelerName}` : ''}${p.notes ? `\nПримечания: ${p.notes}` : ''}`,
  zh: (p, v) =>
    `您好 Maat Journeys！我想预订：${p.itemLabel}\n日期：${p.date}\n人数：${p.passengers}\n车型：${v}${p.roundTrip ? '（往返）' : ''}${p.withGuide ? ' + 当地向导' : ''}\n预估价格：${p.estimatedPrice}${p.travelerName ? `\n姓名：${p.travelerName}` : ''}${p.notes ? `\n备注：${p.notes}` : ''}`,
  ja: (p, v) =>
    `Maat Journeys様、予約をお願いします：${p.itemLabel}\n日程：${p.date}\n人数：${p.passengers}名\n車種：${v}${p.roundTrip ? '（往復）' : ''}${p.withGuide ? ' + 現地ガイド' : ''}\n目安料金：${p.estimatedPrice}${p.travelerName ? `\nお名前：${p.travelerName}` : ''}${p.notes ? `\n備考：${p.notes}` : ''}`,
  pt: (p, v) =>
    `Olá Maat Journeys! Gostaria de reservar: ${p.itemLabel}\nData: ${p.date}\nPassageiros: ${p.passengers}\nVeículo: ${v}${p.roundTrip ? ' (Ida e volta)' : ''}${p.withGuide ? ' + Guia local' : ''}\nPreço estimado: ${p.estimatedPrice}${p.travelerName ? `\nNome: ${p.travelerName}` : ''}${p.notes ? `\nObservações: ${p.notes}` : ''}`,
};

const VEHICLE_LABELS: Record<Locale, Record<VehicleType, string>> = {
  en: { sedan: 'Private Sedan (1–3)', minivan: 'Private Minivan (4–7)', minibus: 'HiAce Minibus (8–14)' },
  ar: { sedan: 'سيارة خاصة (1–3)', minivan: 'فان عائلي (4–7)', minibus: 'ميني باص (8–14)' },
  fr: { sedan: 'Berline privée (1–3)', minivan: 'Minivan privé (4–7)', minibus: 'Minibus HiAce (8–14)' },
  de: { sedan: 'Privatwagen (1–3)', minivan: 'Privat-Minivan (4–7)', minibus: 'Minibus (8–14)' },
  es: { sedan: 'Sedán privado (1–3)', minivan: 'Minivan privada (4–7)', minibus: 'Minibús (8–14)' },
  it: { sedan: 'Berlina privata (1–3)', minivan: 'Minivan privato (4–7)', minibus: 'Minibus (8–14)' },
  ru: { sedan: 'Легковой авто (1–3)', minivan: 'Минивэн (4–7)', minibus: 'Микроавтобус (8–14)' },
  zh: { sedan: '私家轿车 (1–3人)', minivan: '商务车 (4–7人)', minibus: '中巴车 (8–14人)' },
  ja: { sedan: '専用セダン (1–3名)', minivan: '専用ミニバン (4–7名)', minibus: 'マイクロバス (8–14名)' },
  pt: { sedan: 'Sedã privado (1–3)', minivan: 'Minivan privada (4–7)', minibus: 'Micro-ônibus (8–14)' },
};

export function sanitizePhone(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

/** Normalize local Egyptian (010...) or international numbers for `tel:` links. */
export function toTelHref(phone: string): string {
  const digits = sanitizePhone(phone);
  if (digits.startsWith('0') && !digits.startsWith('00')) {
    return `tel:+20${digits.slice(1)}`;
  }
  return `tel:+${digits}`;
}

export function buildWhatsAppMessage(payload: WhatsAppBookingPayload): string {
  const vehicleName = VEHICLE_LABELS[payload.lang][payload.vehicle];
  return TEMPLATES[payload.lang](payload, vehicleName);
}

export function buildWhatsAppUrl(payload: WhatsAppBookingPayload): string {
  const digits = sanitizePhone(payload.phone);
  const text = buildWhatsAppMessage(payload);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}


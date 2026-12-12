// Display currencies. Prices are always stored and charged in Kenya shillings (KES);
// other currencies are shown for reference using these indicative rates (units per 1 USD).
// TODO: replace with a daily live rate feed once the backend exists.
export const PERUSD: Record<string, number> = {USD:1,EUR:.86,GBP:.75,KES:129,UGX:3650,TZS:2450,RWF:1450,ETB:155,SOS:571,BIF:2950,CDF:2850,ZAR:17.5,NGN:1500,GHS:11,EGP:48,MAD:9.2,DZD:130,TND:2.9,ZMW:23,MWK:1750,MZN:64,BWP:13.5,NAD:17.5,XOF:565,XAF:565,AED:3.67,SAR:3.75,QAR:3.64,KWD:.31,BHD:.376,OMR:.385,JOD:.71,ILS:3.3,TRY:42,IQD:1310,INR:88,PKR:281,BDT:122,LKR:300,NPR:140,CNY:7.1,JPY:150,KRW:1400,HKD:7.8,TWD:31,SGD:1.3,MYR:4.2,THB:33,IDR:16300,PHP:58,VND:26000,KHR:4000,LAK:21000,MMK:2100,MNT:3500,KZT:520,UZS:12500,GEL:2.7,AMD:385,AZN:1.7,AUD:1.5,NZD:1.7,CAD:1.38,MXN:18.5,BRL:5.4,ARS:1450,CLP:950,COP:3900,PEN:3.4,BOB:6.9,PYG:7500,UYU:40,GTQ:7.7,CRC:500,DOP:63,JMD:157,TTD:6.8,CHF:.8,SEK:9.5,NOK:10.3,DKK:6.4,ISK:130,PLN:3.65,CZK:21,HUF:340,RON:4.4,BGN:1.68,RSD:100,UAH:41,RUB:90,BYN:3.3};

export const CURRENCY_CODES = Object.keys(PERUSD);
export const POPULAR = ["KES", "USD", "EUR", "GBP", "UGX", "TZS", "AED", "ZAR", "INR", "CNY", "JPY", "CAD", "AUD"];

export function currencyName(code: string): string {
  try {
    return new Intl.DisplayNames(["en"], { type: "currency" }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** Convert an amount in KES to the display currency. */
export function convertKes(kes: number, code: string): number {
  const perUsd = PERUSD[code] ?? PERUSD.KES;
  return (kes / PERUSD.KES) * perUsd;
}

/** Format a KES amount for display in the chosen currency. KES keeps the existing "KES 1,000" style. */
export function formatMoney(kes: number, code: string): string {
  if (code === "KES") return `KES ${Math.round(kes).toLocaleString("en-KE")}`;
  const v = convertKes(kes, code);
  try {
    return new Intl.NumberFormat("en", { style: "currency", currency: code, maximumFractionDigits: v >= 100 ? 0 : 2 }).format(v);
  } catch {
    return `${code} ${Math.round(v).toLocaleString("en")}`;
  }
}

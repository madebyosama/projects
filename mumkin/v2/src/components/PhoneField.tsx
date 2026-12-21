'use client';
import { useMemo, useState, useSyncExternalStore } from 'react';

// ISO country code and dialling code. Names come from Intl.DisplayNames, flags from the ISO letters.
const CODES = 'AF93 AL355 DZ213 AD376 AO244 AG1 AR54 AM374 AU61 AT43 AZ994 BS1 BH973 BD880 BB1 BY375 BE32 BZ501 BJ229 BT975 BO591 BA387 BW267 BR55 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CD243 CR506 CI225 HR385 CU53 CY357 CZ420 DK45 DJ253 DM1 DO1 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FJ679 FI358 FR33 GA241 GM220 GE995 DE49 GH233 GR30 GD1 GT502 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IL972 IT39 JM1 JP81 JO962 KZ7 KE254 KI686 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MR222 MU230 MX52 FM691 MD373 MC377 MN976 ME382 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NZ64 NI505 NE227 NG234 KP850 MK389 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 QA974 RO40 RU7 RW250 KN1 LC1 VC1 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 SD249 SR597 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TO676 TT1 TN216 TR90 TM993 TV688 UG256 UA380 AE971 GB44 US1 UY598 UZ998 VU678 VA39 VE58 VN84 YE967 ZM260 ZW263'
  .split(' ').map((s) => ({ iso: s.slice(0, 2), dial: s.slice(2) }));

const flag = (iso: string) => String.fromCodePoint(...[...iso].map((c) => 0x1f1a5 + c.charCodeAt(0)));

// shortcut: guesses from the time zone, then the browser language; no IP lookup, so a VPN or travel can guess wrong (the list stays editable).
const ZONES: Record<string, string> = { Karachi: 'PK', Riyadh: 'SA', Dubai: 'AE', Qatar: 'QA', Kuwait: 'KW', Bahrain: 'BH', Muscat: 'OM', London: 'GB', Kolkata: 'IN', Calcutta: 'IN', Dhaka: 'BD', Cairo: 'EG', Istanbul: 'TR', Kuala_Lumpur: 'MY', Jakarta: 'ID', Singapore: 'SG', Toronto: 'CA', Vancouver: 'CA', Dublin: 'IE', Berlin: 'DE', Paris: 'FR', Amsterdam: 'NL', Madrid: 'ES', Rome: 'IT', Sydney: 'AU', Melbourne: 'AU', Auckland: 'NZ', Johannesburg: 'ZA', Lagos: 'NG', Nairobi: 'KE', Amman: 'JO', Baghdad: 'IQ', Tehran: 'IR', Kabul: 'AF', Colombo: 'LK', Kathmandu: 'NP', Manila: 'PH', Bangkok: 'TH', Tokyo: 'JP', Seoul: 'KR', Shanghai: 'CN', Hong_Kong: 'HK' };
function guess(): string {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  const city = tz.split('/').pop() ?? '';
  if (ZONES[city]) return ZONES[city];
  if (tz.startsWith('America/') && !/Toronto|Vancouver|Halifax|Winnipeg|Edmonton|Regina/.test(tz)) {
    const r = new Intl.Locale(navigator.language).maximize().region;
    if (r && CODES.some((c) => c.iso === r)) return r;
  }
  const r = new Intl.Locale(navigator.language).maximize().region;
  return r && CODES.some((c) => c.iso === r) ? r : 'PK';
}

export default function PhoneField({ id, name, invalid, describedBy, onBlur }: { id: string; name: string; invalid?: boolean; describedBy?: string; onBlur?: () => void }) {
  const auto = useSyncExternalStore(() => () => {}, guess, () => 'PK'); // server renders PK, the browser its own guess
  const [picked, setIso] = useState<string | null>(null);
  const iso = picked ?? auto;
  const list = useMemo(() => {
    const names = new Intl.DisplayNames(['en'], { type: 'region' });
    return CODES.map((c) => ({ ...c, name: names.of(c.iso) ?? c.iso })).sort((a, b) => a.name.localeCompare(b.name));
  }, []);
  const dial = CODES.find((c) => c.iso === iso)?.dial ?? '';
  return (
    <div className="phone-field">
      <select className="mk-select" name={`${name}-country`} value={iso} onChange={(e) => setIso(e.target.value)} aria-label="Country">
        {list.map((c) => <option key={c.iso} value={c.iso}>{flag(c.iso)} {c.name} (+{c.dial})</option>)}
      </select>
      <span className="phone-dial" aria-hidden="true">+{dial}</span>
      <input className="mk-input" id={id} name={name} type="tel" inputMode="tel" autoComplete="tel-national" aria-invalid={invalid || undefined} aria-describedby={describedBy} onBlur={onBlur} />
      <input type="hidden" name={`${name}-dial`} value={`+${dial}`} />
    </div>
  );
}

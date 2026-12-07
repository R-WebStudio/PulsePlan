const SUPABASE_URL = 'https://nfawywglqfawqsloxaeo.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mYXd5d2dscWZhd3FzbG94YWVvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1OTgyNTEsImV4cCI6MjExMjE3NDI1MX0.KTy8Ubl4jQPc3UC7FmjxBn7Cu8E_hUTY4jLe1yhIR9E';

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const TIMEZONE_OPTIONS = [
  { value: 'Asia/Jakarta', label: 'WIB — Waktu Indonesia Barat (UTC+7)' },
  { value: 'Asia/Makassar', label: 'WITA — Waktu Indonesia Tengah (UTC+8)' },
  { value: 'Asia/Jayapura', label: 'WIT — Waktu Indonesia Timur (UTC+9)' },
  { value: 'Asia/Singapore', label: 'Singapura / Malaysia (UTC+8)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (UTC+9)' },
  { value: 'Europe/London', label: 'London (UTC+0)' },
  { value: 'America/New_York', label: 'New York (UTC-5)' },
];

function detectBrowserTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta';
  } catch {
    return 'Asia/Jakarta';
  }
}

function populateTimezoneSelect(selectElement, selectedValue) {
  selectElement.innerHTML = '';
  TIMEZONE_OPTIONS.forEach((tz) => {
    const option = document.createElement('option');
    option.value = tz.value;
    option.textContent = tz.label;
    if (tz.value === selectedValue) option.selected = true;
    selectElement.appendChild(option);
  });
}

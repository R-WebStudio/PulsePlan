export const metadata = {
  title: 'Aplikasi Next.js + Supabase',
  description: 'Integrasi Next.js App Router dengan Supabase',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{ fontFamily: 'sans-serif', maxWidth: 640, margin: '40px auto', padding: '0 16px' }}>
        {children}
      </body>
    </html>
  );
}

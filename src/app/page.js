import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main>
      <h1>Beranda Aplikasi</h1>
      {user ? (
        <div>
          <p>Berhasil terhubung. Login sebagai: <strong>{user.email}</strong></p>
          <Link href="/login">Kelola Akun / Logout</Link>
        </div>
      ) : (
        <div>
          <p>Supabase siap digunakan. Kamu belum login.</p>
          <Link href="/login">Ke Halaman Login</Link>
        </div>
      )}
    </main>
  );
}

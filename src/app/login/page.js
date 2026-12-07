'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pesan, setPesan] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setPesan('Memproses login...');

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setPesan(`Gagal login: ${error.message}`);
      return;
    }

    router.push('/');
    router.refresh();
  }

  async function handleSignUp() {
    setPesan('Mendaftarkan akun...');

    const { error } = await supabase.auth.signUp({ email, password });

    if (error) {
      setPesan(`Gagal daftar: ${error.message}`);
      return;
    }

    setPesan('Pendaftaran berhasil! Cek email untuk konfirmasi jika diaktifkan.');
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setPesan('Berhasil logout.');
    router.refresh();
  }

  return (
    <main>
      <h1>Login / Daftar</h1>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: 8 }}
        />
        <input
          type="password"
          placeholder="Password (min. 6 karakter)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: 8 }}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit" style={{ padding: '8px 16px' }}>Login</button>
          <button type="button" onClick={handleSignUp} style={{ padding: '8px 16px' }}>Daftar</button>
          <button type="button" onClick={handleLogout} style={{ padding: '8px 16px' }}>Logout</button>
        </div>
      </form>
      {pesan && <p style={{ marginTop: 16 }}>{pesan}</p>}
    </main>
  );
}

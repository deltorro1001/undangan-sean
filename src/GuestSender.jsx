import React, { useState } from 'react';
import { Copy, Share2 } from 'lucide-react';

export default function GuestSender({ invitationUrl, createWhatsAppUrl }) {
  const [name, setName] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const guest = name.trim();
  const link = new URL(invitationUrl);
  if (guest) link.searchParams.set('to', guest);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link.href);
      setCopyStatus('Tautan disalin.');
    } catch {
      setCopyStatus('Salin tautan langsung dari kolom di atas.');
    }
  }

  return (
    <main className="pattern min-h-svh px-5 py-12 sm:py-20">
      <section className="mx-auto max-w-lg rounded-3xl border border-sage/25 bg-cream p-6 shadow-xl shadow-forest/10 sm:p-9">
        <h1 className="font-display text-4xl">Kirim Undangan Sean</h1>
        <p className="mt-3 text-sm leading-6">Isi nama seperti yang ingin ditampilkan pada sampul undangan, lalu pilih penerimanya di WhatsApp.</p>

        <label className="mt-7 block text-sm font-semibold">
          Nama tamu
          <input
            value={name}
            onChange={event => { setName(event.target.value); setCopyStatus(''); }}
            maxLength={80}
            autoComplete="off"
            placeholder="Contoh: Ibu Rina dan keluarga"
            className="mt-2 block w-full rounded-xl border border-sage bg-white px-4 py-3 text-base font-normal"
          />
        </label>

        {guest && (
          <div className="mt-6">
            <div className="rounded-xl border border-gold/50 bg-white p-4 text-center">
              <p className="text-sm">Kepada Yth.</p>
              <p className="mt-1 break-words font-display text-2xl">{guest}</p>
            </div>
            <label className="mt-5 block text-sm font-semibold">
              Tautan undangan
              <input
                value={link.href}
                readOnly
                onFocus={event => event.currentTarget.select()}
                className="mt-2 block w-full rounded-xl border border-sage bg-white px-4 py-3 text-base font-normal"
              />
            </label>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={copyLink} className="inline-flex items-center gap-2 rounded-full border border-forest px-4 py-3 text-sm font-semibold">
                <Copy size={16} aria-hidden="true" /> Salin tautan
              </button>
              <a href={createWhatsAppUrl(link.href, guest)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-semibold text-white">
                <Share2 size={16} aria-hidden="true" /> Kirim via WhatsApp
              </a>
            </div>
            <p role="status" className="mt-2 text-sm">{copyStatus}</p>
          </div>
        )}
        <a href={invitationUrl} className="mt-6 inline-block text-sm underline">Kembali ke undangan</a>
      </section>
    </main>
  );
}

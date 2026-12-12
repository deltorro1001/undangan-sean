import React,{useEffect,useRef,useState}from 'react';
import{CalendarDays,MapPin,MailOpen,Share2,Heart,CheckCircle2,Clock3,ArrowDown,Landmark,Copy,Volume2,VolumeX}from'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import{event}from './config';
import locationThumbnail from './assets/lokasi-acara.jpg';
import GuestSender from './GuestSender';
import seanPortrait from './assets/sean-rafqa-fawwaz.jpeg';
const pad=n=>String(n).padStart(2,'0');
function countdown(){const diff=Math.max(0,new Date(event.date).getTime()-Date.now());return{hari:Math.floor(diff/86400000),jam:Math.floor(diff/3600000)%24,menit:Math.floor(diff/60000)%60,detik:Math.floor(diff/1000)%60};}
function Ornament(){return <div aria-hidden="true" className="mx-auto my-6 flex items-center justify-center gap-3 text-gold"><span className="h-px w-14 bg-gold/50"/><span className="text-xl">✧</span><span className="h-px w-14 bg-gold/50"/></div>}
function LocationSection() {
  const query = encodeURIComponent(event.mapsQuery || event.address);
  const mapsUrl = event.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <section data-scroll-reveal id="lokasi" aria-labelledby="judul-lokasi" className="px-5 py-20 text-center">
      <MapPin aria-hidden="true" className="mx-auto mb-5 text-sage" />
      <h2 id="judul-lokasi" className="font-display text-4xl">Lokasi Acara</h2>
      <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-3xl border border-sage/25 bg-white text-left shadow-lg shadow-forest/5">
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline-offset-[-4px]">
          <img
            src={locationThumbnail}
            alt="Tampak depan lokasi acara di Google Street View. Buka lokasi di Google Maps."
            width="1440"
            height="741"
            loading="lazy"
            className="block h-auto w-full"
          />
        </a>
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="min-w-0 break-words">
            <h3 className="font-display text-2xl">{event.venue}</h3>
            <p className="mt-2 text-sm leading-6 text-forest">{event.address}</p>
            {event.mapsIsExample && <p className="mt-2 text-sm text-forest">Peta contoh · {event.mapsQuery}</p>}
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white hover:bg-sage sm:self-center"
          >
            <MapPin aria-hidden="true" size={17} /> Buka Google Maps
          </a>
        </div>
        <div className="mx-6 flex flex-col items-center gap-4 border-t border-sage/25 py-5 text-center sm:mx-8 sm:flex-row sm:text-left">
          <QRCodeCanvas
            value={mapsUrl}
            size={192}
            level="M"
            marginSize={4}
            title="Kode QR lokasi acara di Google Maps"
            className="shrink-0"
          />
          <div>
            <p className="font-semibold">Pindai kode QR</p>
            <p className="mt-1 text-sm leading-6 text-forest">Gunakan kamera perangkat lain untuk membuka lokasi acara di Google Maps.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BankAccountCard({ bank }) {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyAccountNumber() {
    try {
      await navigator.clipboard.writeText(bank.accountNumber);
      setCopyStatus('Nomor rekening disalin.');
    } catch {
      setCopyStatus('Penyalinan otomatis gagal. Anda dapat menyalin nomor rekening secara manual.');
    }
  }

  return (
    <article className="min-w-0 rounded-3xl border border-sage/25 bg-white p-6 text-left shadow-lg shadow-forest/5 sm:p-8">
      <h3 className="font-display text-2xl">{bank.name}</h3>
      <p className="mt-4 text-sm">Nomor rekening</p>
      <p className="mt-1 break-words text-2xl font-semibold tabular-nums">{bank.accountNumber}</p>
      <p className="mt-2 text-sm">Atas nama {bank.holder}</p>
      <button
        type="button"
        onClick={copyAccountNumber}
        aria-label={`Salin Nomor Rekening ${bank.name}`}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white hover:bg-sage"
      >
        <Copy aria-hidden="true" size={16} /> Salin Nomor Rekening
      </button>
      <p role="status" className={copyStatus ? 'mt-3 text-sm' : 'sr-only'}>{copyStatus}</p>
    </article>
  );
}

function BankSection() {
  const accounts = event.banks ?? (event.bank ? [event.bank] : []);
  const visibleAccounts = accounts.filter(({ name, accountNumber, holder }) => name && accountNumber && holder);

  return (
    <section data-scroll-reveal id="transfer" aria-labelledby="judul-transfer" className="px-5 py-20 text-center">
      <Landmark aria-hidden="true" className="mx-auto mb-5 text-sage" />
      <h2 id="judul-transfer" className="font-display text-4xl">Hadiah Khitanan</h2>
      {visibleAccounts.length ? (
        <div className="mx-auto mt-8 grid max-w-md gap-4 md:max-w-3xl md:grid-cols-2">
          {visibleAccounts.map(bank => <BankAccountCard key={bank.accountNumber} bank={bank} />)}
        </div>
      ) : (
        <p className="mx-auto mt-8 max-w-md rounded-3xl border border-sage/25 bg-white p-6 text-sm">
          Informasi rekening belum tersedia.
        </p>
      )}
    </section>
  );
}

function createWhatsAppUrl(invitationUrl, guestName) {
  const message = [
    'Assalamu’alaikum.',
    ...(guestName ? ['Kepada Yth. *' + guestName + '*'] : []),
    '',
    'Kami mengundang Bpk/Ibu/Saudara/i untuk menghadiri tasyakuran khitanan *' + event.child + '*.',
    event.dateLabel + ', pukul ' + event.timeLabel + '.',
    '',
    'Buka undangan, lokasi acara, dan detail lainnya:',
    invitationUrl,
    '',
    'Salam hangat,',
    event.parents,
  ].join('\n');
  return 'https://wa.me/?text=' + encodeURIComponent(message);
}

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const invitationUrl = new URL(window.location.pathname, window.location.origin);
  invitationUrl.searchParams.set('v', '2');

  if (params.get('admin') === '1') {
    return <GuestSender invitationUrl={invitationUrl.href} createWhatsAppUrl={createWhatsAppUrl} />;
  }

  const guestName = params.get('to')?.trim().slice(0, 80);
  return <Invitation guestName={guestName} invitationUrl={invitationUrl.href} />;
}

function Invitation({ guestName, invitationUrl }) {
const guest = guestName || 'Tamu Undangan';
const [opened, setOpened] = useState(false);
const content = useRef(null);
const music = useRef(null);
const [musicMuted, setMusicMuted] = useState(false);
const [musicBlocked, setMusicBlocked] = useState(false);
const [time, setTime] = useState(countdown);
const [name, setName] = useState(guestName || '');
const [attendance, setAttendance] = useState('Hadir');
const [message, setMessage] = useState('');
const [submitted, setSubmitted] = useState(false);
const [error, setError] = useState('');

useEffect(() => {
  if (!opened) return;
  const timer = setInterval(() => setTime(countdown()), 1000);
  return () => clearInterval(timer);
}, [opened]);

useEffect(() => {
  if (!opened || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('scroll-reveal-visible');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -32px' });

  const sections = content.current.querySelectorAll('[data-scroll-reveal]');
  for (const section of sections) {
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      section.classList.add('scroll-reveal-pending');
      observer.observe(section);
    }
  }
  return () => observer.disconnect();
}, [opened]);

function playMusic() {
  music.current?.play().then(
    () => setMusicBlocked(false),
    () => setMusicBlocked(true),
  );
}

function openInvitation() {
  playMusic();
  setTime(countdown());
  setOpened(true);
}

const isPublished = window.location.protocol === 'https:';
const whatsappUrl = createWhatsAppUrl(invitationUrl);

function submit(event) {
  event.preventDefault();
  setError('');
  if (!name.trim()) {
    setError('Masukkan nama lengkap Anda.');
    return;
  }

  const entry = {
    name: name.trim(),
    attendance,
    message: message.trim(),
    date: new Date().toISOString(),
  };
  try {
    const previous = JSON.parse(localStorage.getItem('khitanan-rsvp') || '[]');
    localStorage.setItem('khitanan-rsvp', JSON.stringify([...previous, entry]));
    setSubmitted(true);
  } catch {
    setError('Konfirmasi gagal disimpan. Periksa pengaturan penyimpanan browser Anda.');
  }
}
return <main className="overflow-x-clip">
{event.musicUrl && <audio ref={music} src={event.musicUrl} preload="none" loop />}
{opened && event.musicUrl && (
  <button
    type="button"
    onClick={() => {
      if (musicBlocked) {
        playMusic();
        return;
      }
      music.current.muted = !music.current.muted;
      setMusicMuted(music.current.muted);
    }}
    className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-semibold text-white shadow-lg"
  >
    {musicMuted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
    {musicBlocked ? 'Putar Musik' : musicMuted ? 'Unmute' : 'Mute'}
  </button>
)}
{!opened?<section className="pattern flex min-h-svh items-center justify-center px-4 py-6 sm:px-5 sm:py-10"><div className="reveal w-full max-w-md rounded-t-[180px] rounded-b-3xl border border-sage/20 bg-cream px-5 pb-8 pt-14 text-center sm:p-8 sm:pt-20 shadow-2xl shadow-forest/10"><div className="text-xs uppercase tracking-[.35em] text-sage">Bismillahirrahmanirrahim</div><Ornament/><p className="mb-4 text-xs uppercase tracking-[.35em] text-sage">Undangan Khitanan</p><h1 className="font-display text-5xl leading-tight sm:text-6xl">{event.child}</h1><p className="mt-5 text-sm text-sage">{event.dateLabel}</p><Ornament/><p className="text-sm text-sage">Kepada Yth.</p><p className="mt-1 break-words text-xl font-semibold">{guest}</p><button onClick={openInvitation} className="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-white transition hover:bg-sage"><MailOpen size={18}/> Buka Undangan</button></div></section>:<div ref={content}>
<header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-sage/15 bg-cream/95 px-4 py-4 backdrop-blur sm:px-5 md:px-12"><a href="#home" className="font-display text-xl">Khitanan <span className="text-gold">✧</span></a><nav className="flex items-center gap-3 text-xs font-semibold sm:gap-5 sm:text-sm"><a href="#acara" className="hover:text-sage">Acara</a><a href="#lokasi" className="hover:text-sage">Lokasi</a><a href="#rsvp" className="hover:text-sage">RSVP</a></nav></header>
<section id="home" className="pattern px-5 py-14 sm:py-20 lg:py-24">
  <div className="mx-auto grid max-w-5xl items-center gap-9 text-center md:grid-cols-2 md:gap-10 lg:gap-16">
    <div>
      <p className="text-xs uppercase tracking-[.28em] text-forest">Dengan rasa syukur</p>
      <Ornament />
      <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
        Tasyakuran <span className="block italic text-forest">Khitanan</span>
      </h1>
      <p className="mt-5 font-display text-3xl sm:text-4xl">{event.child}</p>
      <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-forest">{event.intro}</p>
      <a href="#acara" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest">
        Detail Acara <ArrowDown aria-hidden="true" size={16} />
      </a>
    </div>
    <figure className="mx-auto w-full max-w-sm rounded-t-[6rem] rounded-b-3xl border border-gold/60 bg-cream p-2 shadow-xl shadow-forest/10 md:max-w-none lg:rounded-t-[9rem]">
      <img
        src={seanPortrait}
        alt="Sean Rafqa Fawwaz bersama burung makaw"
        width="1200"
        height="1600"
        className="block aspect-[4/3] w-full rounded-t-[5.5rem] rounded-b-2xl object-cover object-[50%_85%] lg:rounded-t-[8.5rem]"
      />
    </figure>
  </div>
</section>
<section data-scroll-reveal id="acara" className="bg-white px-5 py-20 text-center"><p className="text-xs uppercase tracking-[.3em] text-sage">Waktu dan Tempat</p><h2 className="mt-4 font-display text-4xl">Hari yang Istimewa</h2><Ornament/><div className="mx-auto mt-10 grid max-w-3xl gap-5 md:grid-cols-2"><div className="rounded-3xl border border-sage/20 p-8"><CalendarDays className="mx-auto mb-4 text-sage"/><h3 className="font-display text-2xl">Tanggal</h3><p className="mt-3 text-sm text-sage">{event.dateLabel}</p></div><div className="rounded-3xl border border-sage/20 p-8"><Clock3 className="mx-auto mb-4 text-sage"/><h3 className="font-display text-2xl">Waktu</h3><p className="mt-3 text-sm text-sage">{event.timeLabel}</p></div></div><p className="mt-12 text-sm text-sage">Menuju hari bahagia</p><div className="mx-auto mt-5 grid max-w-md grid-cols-4 gap-2 sm:gap-3">{Object.entries(time).map(([key,val])=><div key={key} className="min-w-0 rounded-xl bg-cream px-1 py-3 sm:px-3"><div className="font-display text-2xl sm:text-3xl">{pad(val)}</div><div className="mt-1 text-xs capitalize text-sage">{key}</div></div>)}</div></section>
<LocationSection />
<section data-scroll-reveal id="rsvp" className="bg-white px-5 py-20"><div className="mx-auto max-w-lg text-center"><Heart className="mx-auto mb-4 text-sage"/><h2 className="font-display text-4xl">Konfirmasi Kehadiran</h2><p className="mt-4 text-sm leading-7 text-sage">Mode demo. Konfirmasi dan ucapan disimpan di browser ini.</p>{submitted?<div role="status" className="mt-9 rounded-2xl bg-cream p-8"><CheckCircle2 className="mx-auto mb-3 text-sage"/><p className="font-semibold">Terima kasih atas konfirmasinya!</p><p className="mt-2 text-xs text-sage">Konfirmasi tersimpan pada perangkat ini (mode demo).</p><button onClick={()=>{setSubmitted(false);setName('');setAttendance('Hadir');setMessage('')}} className="mt-4 text-sm underline">Isi kembali</button></div>:<form onSubmit={submit} className="mt-9 space-y-4 text-left"><label className="block text-sm">Nama lengkap<input required maxLength={80} value={name} onChange={e=>setName(e.target.value)} placeholder="Nama Anda" className="mt-2 w-full rounded-xl border border-sage/30 bg-cream px-4 py-3 outline-none focus:border-forest"/></label><label className="block text-sm">Konfirmasi<select value={attendance} onChange={e=>setAttendance(e.target.value)} className="mt-2 w-full rounded-xl border border-sage/30 bg-cream px-4 py-3"><option>Hadir</option><option>Tidak hadir</option><option>Belum pasti</option></select></label><label className="block text-sm">Doa dan ucapan<textarea rows="4" maxLength={500} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tuliskan doa dan ucapan..." className="mt-2 w-full resize-none rounded-xl border border-sage/30 bg-cream px-4 py-3 outline-none focus:border-forest"/></label>{error && <p role="alert" className="text-sm text-red-800">{error}</p>}<button className="w-full rounded-full bg-forest px-6 py-4 font-semibold text-white hover:bg-sage">Simpan Konfirmasi</button></form>}</div></section>
<BankSection />
<footer data-scroll-reveal className="border-t border-sage/15 px-5 py-16 text-center"><p className="font-display text-2xl">Terima Kasih</p><p className="mt-3 text-sm text-sage">Atas doa dan kehadiran Bapak/Ibu/Saudara/i.</p><p className="mt-6 text-sm">Keluarga {event.parents}</p>{isPublished ? (
  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-sage/40 px-6 py-3 text-sm hover:bg-white">
    <Share2 aria-hidden="true" size={16} /> Bagikan via WhatsApp
  </a>
) : (
  <p className="mt-8 text-sm">Bagikan via WhatsApp tersedia setelah undangan dipublikasikan.</p>
)}</footer></div>}</main>}

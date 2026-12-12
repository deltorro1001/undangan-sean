import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const videoId = 'uDxW9LevB-Q';
const videoUrl = 'https://www.youtube.com/watch?v=' + videoId;

export default function InvitationMusic() {
  const iframe = useRef(null);
  const player = useRef(null);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const params = new URLSearchParams({
    enablejsapi: '1',
    origin: window.location.origin,
    autoplay: '1',
    playsinline: '1',
    loop: '1',
    playlist: videoId,
  });

  useEffect(() => {
    let active = true;
    const frame = iframe.current;

    function connect() {
      if (!active || player.current || !window.YT?.Player) return;
      player.current = new window.YT.Player(frame, {
        events: {
          onReady: ({ target }) => {
            if (!active) return;
            setReady(true);
            target.playVideo();
          },
          onAutoplayBlocked: () => { if (active) setBlocked(true); },
          onStateChange: ({ data }) => { if (active && data === 1) setBlocked(false); },
          onError: () => { if (active) setFailed(true); },
        },
      });
    }

    let script = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.append(script);
    }
    const pending = window.setInterval(() => {
      connect();
      if (player.current) window.clearInterval(pending);
    }, 100);
    const timeout = window.setTimeout(() => {
      window.clearInterval(pending);
      if (!player.current?.playVideo) setFailed(true);
    }, 15000);

    return () => {
      active = false;
      window.clearInterval(pending);
      window.clearTimeout(timeout);
      player.current = null;
    };
  }, []);

  function toggleMute() {
    if (muted) player.current.unMute();
    else player.current.mute();
    setMuted(!muted);
  }

  return (
    <section aria-label="Musik undangan" className="px-5 pb-10 text-center">
      <div className="mx-auto max-w-lg rounded-3xl border border-sage/25 bg-white p-4 sm:p-5">
        <iframe
          ref={iframe}
          src={`https://www.youtube.com/embed/${videoId}?${params}`}
          title="Musik undangan dari YouTube"
          className="mx-auto block aspect-video min-h-[200px] w-full rounded-xl border-0 bg-forest"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
        {blocked && !failed && (
          <button type="button" onClick={() => player.current?.playVideo()} className="mt-4 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white">
            Putar Musik
          </button>
        )}
        {failed && <a className="mt-4 inline-block text-sm underline" href={videoUrl} target="_blank" rel="noopener noreferrer">Dengarkan musik di YouTube</a>}
      </div>
      {ready && !failed && (
        <button type="button" onClick={toggleMute} aria-label={muted ? 'Unmute musik' : 'Mute musik'} className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-semibold text-white shadow-lg">
          {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          {muted ? 'Unmute' : 'Mute'}
        </button>
      )}
    </section>
  );
}

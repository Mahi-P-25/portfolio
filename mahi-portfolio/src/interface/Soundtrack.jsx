import { useEffect, useRef, useState } from "react";

const track = "2bw4WgXyXP90hIex7ur58y";
const preference = "mahi.soundtrack";
let sdk;

function loadSpotify() {
  if (!sdk)
    sdk = new Promise((resolve, reject) => {
      window.onSpotifyIframeApiReady = resolve;
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      script.onerror = reject;
      document.head.append(script);
    });
  return sdk;
}

export default function Soundtrack() {
  const mount = useRef(null);
  const controller = useRef(null);
  const requested = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let disposed = false;
    try {
      requested.current = localStorage.getItem(preference) !== "off";
    } catch {
      /* Storage is optional. */
    }
    loadSpotify()
      .then((api) => {
        if (disposed) return;
        const target = document.createElement("div");
        mount.current.replaceChildren(target);
        api.createController(
          target,
          { uri: "spotify:track:" + track, width: "100%", height: 152 },
          (player) => {
            if (disposed) {
              player.destroy();
              return;
            }
            controller.current = player;
            const frame = mount.current.querySelector("iframe");
            if (frame) {
              frame.loading = "eager";
              frame.title = "The Imperial March — Spotify player";
            }
            player.addListener("ready", () => {
              if (!disposed && requested.current) player.play();
            });
            player.addListener("playback_update", ({ data }) => {
              if (disposed) return;
              setPlaying(!data.isPaused);
              if (!data.isPaused) setOpen(false);
            });
          },
        );
      })
      .catch(() => {
        /* The direct Spotify link is available if the embed is blocked. */
      });
    return () => {
      disposed = true;
      controller.current?.destroy();
      controller.current = null;
    };
  }, []);

  function toggle() {
    const enable = !(playing || open);
    requested.current = enable;
    try {
      localStorage.setItem(preference, enable ? "on" : "off");
    } catch {
      /* Private browsing. */
    }
    if (enable) {
      setOpen(true);
      controller.current?.play();
    } else {
      controller.current?.pause();
      setPlaying(false);
      setOpen(false);
    }
  }

  return (
    <div className="sound">
      <button
        className="sound-switch"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="sound-player"
      >
        {playing
          ? "Soundtrack · Off"
          : open
            ? "Close player ×"
            : "Play soundtrack ▸"}
      </button>
      <section
        id="sound-player"
        className="sound-player"
        hidden={!open}
        aria-label="The Imperial March"
      >
        <div ref={mount} />
        <a
          href={`https://open.spotify.com/track/${track}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          The Imperial March on Spotify ↗
        </a>
      </section>
    </div>
  );
}

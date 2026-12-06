export default function AfterHoursEntry({ onOpen }) {
  return (
    <section className="after-entry" aria-labelledby="after-entry-title">
      <h2 id="after-entry-title">
        <button
          className="after-ticket"
          aria-haspopup="dialog"
          onClick={onOpen}
        >
          <span className="ticket-copy">
            <strong>
              After hours<span>.</span>
            </strong>
            <small>Formula 1, Star Wars &amp; anime</small>
          </span>
          <span className="mini-deck" aria-hidden="true">
            <span className="mini-print mini-race">
              <b>33</b>
              <img alt="" src="/art/red-bull.webp" />
            </span>
            <span className="mini-print mini-vader">
              <img alt="" src="/art/darth-vader.webp" />
            </span>
            <span className="mini-print mini-mash">
              <img alt="" src="/art/mash-burnedead.webp" />
            </span>
          </span>
          <span className="ticket-arrow" aria-hidden="true">
            ↗
          </span>
        </button>
      </h2>
    </section>
  );
}

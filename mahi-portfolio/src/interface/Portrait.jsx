export default function Portrait() {
  return (
    <figure className="portrait-panel">
      <div className="scope" aria-hidden="true">
        <div className="crosshair horizontal" />
        <div className="crosshair vertical" />
        <div className="dial" />
      </div>
      <img
        className="portrait"
        src="/images/profile.webp"
        alt="Mahi"
        width="400"
        height="400"
        fetchPriority="high"
      />
      <figcaption>
        <span>
          B.Tech <b>/</b> ECE
        </span>
        <span className="stripes" aria-hidden="true" />
      </figcaption>
    </figure>
  );
}

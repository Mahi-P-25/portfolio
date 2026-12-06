import { useLayoutEffect, useRef, useState } from "react";
import Modal from "./Modal";
import TrackedFrame from "./TrackedFrame";
import { interests } from "../data/prints";
function Poster({ interest, index, active }) {
  const [take, setTake] = useState(0);
  const racing = interest.theme === "racing";
  return (
    <figure className="poster-frame" aria-label={interest.title + " poster"}>
      <div
        className={"poster " + interest.theme}
        key={active ? "active-" + take : "idle"}
      >
        {racing ? (
          <>
            <span className="race-number" aria-hidden="true">
              33
            </span>
            <div className="racing-lines" aria-hidden="true" />
            <img
              className="car"
              src="/art/red-bull.webp"
              alt="Red Bull Formula 1 car in profile"
            />
          </>
        ) : (
          <img className="poster-art" src={interest.image} alt={interest.alt} />
        )}
        {racing && (
          <div className="starting-grid" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} style={{ "--lap": i }} />
            ))}
          </div>
        )}
        {interest.theme === "galaxy" && (
          <div className="hyperspace" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
              <i
                key={i}
                style={{
                  "--angle": i * 20 + 7 + "deg",
                  "--distance": 12 + (i % 4) * 5 + "cqw",
                }}
              />
            ))}
          </div>
        )}
        {interest.theme === "ink" && (
          <span className="impact-lettering" aria-hidden="true">
            WHAM!
          </span>
        )}
        <div className="scene-effect" aria-hidden="true" />
        <div className="poster-grain" aria-hidden="true" />
        <div className="poster-top">
          <span className="print-label">{interest.title}</span>
        </div>
        <div className="poster-bottom">
          <span>{interest.caption}</span>
          {racing && (
            <i className="dutch-flag" aria-label="Netherlands" />
          )}
        </div>
      </div>
      <div className="commentary-track">
        <p aria-live="polite" aria-atomic="true">
          {interest.comments[take % interest.comments.length]}
        </p>
        <button onClick={() => setTake((value) => value + 1)}>
          {interest.action} <span aria-hidden="true">↻</span>
        </button>
      </div>
      <figcaption>
        <span>
          <a
            className="print-source"
            href={interest.source}
            target="_blank"
            rel="noopener noreferrer"
          >
            Image source <span aria-hidden="true">↗</span>
          </a>
        </span>
        {interest.theme === "ink" && (
          <a
            className="print-source"
            href="https://myanimelist.net/profile/Mau_Sensai"
            target="_blank"
            rel="noopener noreferrer"
          >
            MyAnimeList ↗
          </a>
        )}
        <span>Print 0{index + 1} / 03</span>
      </figcaption>
    </figure>
  );
}

export default function AfterHours({ onDismiss, selected, setSelected }) {
  const swipeStart = useRef(null);

  const slides = useRef([]);
  const previous = useRef(selected);
  const direction = useRef(1);

  function selectPrint(index, step = Math.sign(index - selected)) {
    if (index === selected) return;
    direction.current = step;
    setSelected(index);
  }

  function stepPrint(step) {
    selectPrint((selected + step + interests.length) % interests.length, step);
  }

  // Continue from the rendered position if a second gesture interrupts a slide.
  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = selected;
    if (from === selected) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const [index, node] of slides.current.entries()) {
      const running = node.getAnimations();
      const entering = index === selected;
      const current = running.length ? getComputedStyle(node).transform : null;
      running.forEach((animation) => animation.cancel());
      if (reduced || (!entering && index !== from)) continue;
      const offset = direction.current * 100;
      const start =
        current || (entering ? `translateX(${offset}%)` : "translateX(0)");
      const end = entering ? "translateX(0)" : `translateX(${-offset}%)`;
      node.animate(
        [
          { transform: start, visibility: "visible" },
          { transform: end, visibility: "visible" },
        ],
        { duration: 360, easing: "cubic-bezier(.22,.8,.22,1)" },
      );
    }
  }, [selected]);

  function navigatePrints(event) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    stepPrint(step);
    if (event.target.closest(".choices")) {
      event.currentTarget
        .querySelectorAll(".choices button")
        [(selected + step + interests.length) % interests.length].focus();
    }
  }

  function beginSwipe(event) {
    swipeStart.current =
      event.touches.length === 1
        ? [event.touches[0].clientX, event.touches[0].clientY]
        : null;
  }

  function finishSwipe(event) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || event.touches.length) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start[0];
    const dy = touch.clientY - start[1];
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      stepPrint(dx < 0 ? 1 : -1);
    }
  }

  return (
    <Modal
      titleId="after-title"
      onDismiss={onDismiss}
      onKeyDown={navigatePrints}
    >
      <div className="dialog-head">
        <h2 id="after-title">After hours</h2>
        <button className="close" aria-label="Close prints" onClick={onDismiss}>
          ×
        </button>
      </div>
      <TrackedFrame
        className="print-surface"
        onTouchStart={beginSwipe}
        onTouchEnd={finishSwipe}
        onTouchCancel={() => {
          swipeStart.current = null;
        }}
      >
        <div
          className="slide-viewport"
          id="interest-poster"
          aria-label="Interest prints"
        >
          {interests.map((interest, i) => (
            <div
              key={interest.theme}
              className="print-slide"
              data-active={i === selected}
              aria-hidden={i !== selected}
              inert={i !== selected}
              ref={(node) => {
                slides.current[i] = node;
              }}
            >
              <Poster interest={interest} index={i} active={i === selected} />
            </div>
          ))}
        </div>
      </TrackedFrame>
      <nav className="gallery-controls" aria-label="Browse prints">
        <button onClick={() => stepPrint(-1)} aria-label="Previous print">
          ←
        </button>
        <div className="choices">
          {interests.map(({ title }, i) => (
            <button
              key={title}
              aria-pressed={selected === i}
              aria-controls="interest-poster"
              onClick={() => selectPrint(i)}
            >
              {title}
            </button>
          ))}
        </div>
        <button onClick={() => stepPrint(1)} aria-label="Next print">
          →
        </button>
      </nav>
    </Modal>
  );
}

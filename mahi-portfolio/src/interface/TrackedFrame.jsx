import { useRef } from "react";

export default function TrackedFrame({
  as: Element = "div",
  children,
  ...props
}) {
  const light = useRef(null);
  const bounds = useRef(null);

  function track(event) {
    if (event.pointerType !== "mouse" || !bounds.current) return;
    const rect = bounds.current;
    light.current.style.transform = `translate3d(${event.clientX - rect.left - 90}px, ${event.clientY - rect.top - 90}px, 0)`;
  }

  return (
    <Element
      {...props}
      onPointerEnter={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        bounds.current = event.currentTarget.getBoundingClientRect();
        track(event);
      }}
      onPointerLeave={() => {
        bounds.current = null;
      }}
      onPointerMove={track}
    >
      {children}
      <span className="edge-mask" aria-hidden="true">
        <span ref={light} className="edge-light" />
      </span>
    </Element>
  );
}

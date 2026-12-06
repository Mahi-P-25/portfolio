import { useRef, useState } from "react";
import Modal from "./Modal";

export default function CommandPalette({ commands, onDismiss }) {
  const search = useRef(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const matches = commands.filter((command) =>
    command.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function handleKeys(event) {
    if (!matches.length || event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      matches[active].run();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const next = (active + direction + matches.length) % matches.length;
      setActive(next);
      document
        .getElementById("cmd-" + next)
        ?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <Modal
      initialFocus={search}
      className="palette"
      titleId="command-title"
      onDismiss={onDismiss}
    >
      <header className="dialog-head">
        <h2 id="command-title">Commands</h2>
        <button
          className="close"
          onClick={onDismiss}
          aria-label="Close commands"
        >
          ×
        </button>
      </header>
      <input
        ref={search}
        role="combobox"
        aria-label="Find a command"
        aria-controls="command-results"
        aria-expanded="true"
        aria-autocomplete="list"
        aria-activedescendant={matches.length ? "cmd-" + active : undefined}
        placeholder="Find a command…"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
        }}
        onKeyDown={handleKeys}
      />
      <ul role="listbox" aria-label="Commands" id="command-results">
        {matches.map((command, i) => (
          <li
            key={command.label}
            id={"cmd-" + i}
            role="option"
            aria-selected={i === active}
            onPointerMove={() => setActive(i)}
            onMouseDown={(event) => event.preventDefault()}
            onClick={command.run}
          >
            <span>{command.label}</span>
            <span aria-hidden="true">{command.mark}</span>
          </li>
        ))}
      </ul>
      {!matches.length && <p role="status">No matching commands.</p>}
      <p className="palette-help">↑ ↓ select　 Enter run　 Esc close</p>
    </Modal>
  );
}

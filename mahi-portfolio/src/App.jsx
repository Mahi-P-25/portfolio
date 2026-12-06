import { useEffect, useRef, useState } from "react";
import { profile } from "./data/profile";
import AfterHoursEntry from "./interface/AfterHoursEntry";
import AfterHours from "./interface/AfterHours";
import CommandPalette from "./interface/CommandPalette";
import IndiaClock from "./interface/IndiaClock";
import PortfolioDetails from "./interface/PortfolioDetails";
import Soundtrack from "./interface/Soundtrack";
import Portrait from "./interface/Portrait";

function SocialLink({ href, children }) {
  return (
    <a className="text-link" href={href}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function App() {
  const [selectedPrint, setSelectedPrint] = useState(0);
  const [overlay, setOverlay] = useState(null);
  const [feedback, setFeedback] = useState("");
  const resetFeedback = useRef(null);

  useEffect(() => {
    function shortcut(event) {
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        !event.shiftKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (!event.repeat)
          setOverlay((current) => (current === "commands" ? null : "commands"));
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("keydown", shortcut);
      clearTimeout(resetFeedback.current);
    };
  }, []);

  function dismiss() {
    setOverlay(null);
  }

  function jump(id) {
    dismiss();
    requestAnimationFrame(() => document.getElementById(id)?.focus());
  }

  async function copyEmail() {
    dismiss();
    try {
      await navigator.clipboard.writeText(profile.email);
      setFeedback("[COPIED]");
    } catch {
      setFeedback(profile.email);
    }
    clearTimeout(resetFeedback.current);
    resetFeedback.current = setTimeout(() => setFeedback(""), 4500);
  }

  const commands = [
    { label: "Jump to profile", mark: "01", run: () => jump("name") },
    { label: "Jump to skills", mark: "02", run: () => jump("skill-title") },
    {
      label: "Jump to current work",
      mark: "03",
      run: () => jump("focus-title"),
    },
    { label: "Open After hours", mark: "+", run: () => setOverlay("prints") },
    { label: "Copy email address", mark: "@", run: copyEmail },
    {
      label: "Open GitHub",
      mark: "↗",
      run: () => location.assign(profile.githubUrl),
    },
    {
      label: "Open LinkedIn",
      mark: "↗",
      run: () => location.assign(profile.linkedinUrl),
    },
  ];

  return (
    <div className="shell">
      <header className="masthead">
        <Soundtrack />
        <IndiaClock />
      </header>
      <main>
        <section className="hero" id="profile" aria-labelledby="name">
          <div className="intro">
            <h1 id="name" tabIndex={-1}>
              Mahi<span>.</span>
            </h1>
            <p className="lead">
              Electronics and communication engineering student at{" "}
              <strong>VIT-AP University</strong>.
            </p>
            <p className="bio">
              I wanted to know what happens when you tap an app. I started
              learning Python. The short answer is that I now have more
              questions.
            </p>
            <p className="motto">
              <q>Larp till it compiles.</q>
            </p>
            <nav className="actions" aria-label="Contact">
              <a className="contact" href={"mailto:" + profile.email}>
                Email me <span aria-hidden="true">↗</span>
              </a>
              <SocialLink href={profile.githubUrl}>GitHub</SocialLink>
              <SocialLink href={profile.linkedinUrl}>LinkedIn</SocialLink>
            </nav>
          </div>
          <Portrait />
        </section>
        <PortfolioDetails />
        <AfterHoursEntry onOpen={() => setOverlay("prints")} />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Mahi</span>
        <div className="utilities">
          <button onClick={copyEmail}>Copy email</button>
        </div>
      </footer>
      <div className="copy-status" role="status">
        {feedback}
      </div>
      {overlay === "commands" && (
        <CommandPalette commands={commands} onDismiss={dismiss} />
      )}
      {overlay === "prints" && (
        <AfterHours
          selected={selectedPrint}
          setSelected={setSelectedPrint}
          onDismiss={dismiss}
        />
      )}
    </div>
  );
}

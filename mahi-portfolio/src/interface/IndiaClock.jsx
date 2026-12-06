import { useEffect, useState } from "react";
const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export default function IndiaClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const update = () => setNow(new Date());
    const timer = window.setInterval(update, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <span className="clock">
      <span className="status-light" />
      India <span className="clock-divider">/</span>{" "}
      <time dateTime={now.toISOString()}>{localTime.format(now)} IST</time>
    </span>
  );
}

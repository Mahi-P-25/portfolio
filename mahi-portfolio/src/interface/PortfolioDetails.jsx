import { toolkit } from "../data/profile";

export default function PortfolioDetails() {
  return (
    <div className="details">
      <section aria-labelledby="skill-title">
        <h2 id="skill-title" tabIndex={-1}>
          Skills
        </h2>
        <dl className="skills">
          {toolkit.map(([label, names]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {names.map((name) => (
                  <span key={name} className="skill">
                    {name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="focus-title">
        <h2 id="focus-title" tabIndex={-1}>
          On my desk
        </h2>
        <div className="focus">
          <span className="focus-tag">Now</span>
          <p>
            Solving programming problems in <strong>Python and Java</strong>{" "}
            alongside my ECE coursework.
          </p>
        </div>
        <div className="focus">
          <span className="focus-tag">Next</span>
          <p>
            Make a <strong>small game</strong>. Hand it to a friend. See how
            quickly they find the one button I forgot to test.
          </p>
        </div>
      </section>
    </div>
  );
}

import type { ResumeEntry } from "@/data/resume";
import TransitionLink from "./TransitionLink";

/** Timeline block used for experience and education on the About page. */
export default function ResumeList({ entries }: { entries: ResumeEntry[] }) {
  return (
    <div className="custom-inner-holder">
      {entries.map((e, i) => (
        <div className="custom-inner" key={e.heading}>
          <div className="row">
            <div className="col-md-5">
              <div className="resum-header">
                <i className={e.icon}></i>
                <h3>{e.heading}</h3>
                <span>{e.period}</span>
              </div>
              <div className="ci-num">
                <span>{String(i + 1).padStart(2, "0")}.</span>
              </div>
            </div>
            <div className="col-md-7">
              <div className="custom-inner-content fl-wrap">
                <h4>{e.title}</h4>
                <p>{e.text}</p>
                {e.bullets && (
                  <ul>
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {e.link &&
                  (e.link.internal ? (
                    <TransitionLink href={e.link.href} className="cus-inner-head-link color-bg">
                      {e.link.label}
                    </TransitionLink>
                  ) : (
                    <a href={e.link.href} className="cus-inner-head-link color-bg" target="_blank" rel="noopener noreferrer">
                      {e.link.label}
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

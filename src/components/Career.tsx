import { buildCareer } from '../lib/career';
import type { ExperienceItem } from '../data/types';

interface CareerProps {
  experience: ExperienceItem[];
  /** The owner's own statement of the span, such as "4+". */
  years: string;
}

/** The working career as a dimension string: its two ends and a tick at each real start date. */
export function Career({ experience, years }: CareerProps) {
  const career = buildCareer(experience);
  if (!career) return null;

  return (
    <figure className="career">
      <figcaption className="career__value">
        <span className="career__figure">{years}</span>
        <span>years in production, {career.from} to now</span>
      </figcaption>

      <div className="career__line">
        <div className="dim" aria-hidden="true" />
        <ol className="career__marks">
          {career.marks.map((mark) => (
            <li key={mark.id} className="career__mark" style={{ ['--at' as string]: mark.offset }}>
              <span className="career__org">{mark.label}</span>
              <span className="measured">{mark.date}</span>
            </li>
          ))}
          <li className="career__mark career__mark--end" style={{ ['--at' as string]: 1 }}>
            <span className="career__org">{career.to}</span>
          </li>
        </ol>
      </div>
    </figure>
  );
}

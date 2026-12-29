import { Burst } from "@/components/ui/Burst";

type Props = { label: string; line: string; badge: { big: string; small: string }; tag: string };

// A phone drawn as a poster of Antoja: the brand's firework, its steaming bowl, and two stickers that step out of the
// screen. All of it is vector and sized in % of the phone (see .brand-phone in globals.css).
export const BrandPhone = ({ label, line, badge, tag }: Props) => (
  <div role="img" aria-label={label} className="brand-phone">
    <div className="brand-phone-body">
      <div className="brand-phone-screen">
        <Burst rays="#e63a27" dots="none" className="brand-phone-burst" />
        <svg viewBox="0 0 200 210" className="brand-phone-bowl" aria-hidden focusable="false">
          <g fill="none" strokeWidth="13" strokeLinecap="round">
            <path className="steam" d="M66 84c-9-14 7-24 0-40" stroke="#fbf5ec" />
            <path className="steam" d="M96 84c-11-18 9-34 0-58" stroke="#f6b93b" />
            <path className="steam" d="M126 84c-9-14 7-24 0-40" stroke="#fbf5ec" />
          </g>
          <path d="M148 106l34-52M164 106l28-43" stroke="#fbf5ec" strokeWidth="8" strokeLinecap="round" />
          <path d="M14 112h164a82 82 0 0 1-164 0z" fill="#fbf5ec" />
          <rect x="6" y="98" width="180" height="19" rx="9.5" fill="#f6b93b" />
        </svg>
        <p className="brand-phone-name display-tall">Antoja</p>
        <p className="brand-phone-line">{line}</p>
        <span className="brand-phone-island" />
      </div>
    </div>
    <span className="brand-phone-badge">
      <b>{badge.big}</b>
      {badge.small}
    </span>
    <span className="brand-phone-tag">{tag}</span>
  </div>
);

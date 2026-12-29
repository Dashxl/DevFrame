import { PhoneBody } from "@/components/ui/PhoneBody";

const FLAGS = ["#c22e1e", "#158052", "#f6b93b", "#c22e1e", "#158052"];

// A phone with Antoja's opening screen: its bowl and its name under a string of papel picado. Vector, and sized in %
// of the phone (see .brand-phone in globals.css).
export const BrandPhone = ({ label }: { label: string }) => (
  <div role="img" aria-label={label} className="brand-phone">
    <div className="brand-phone-body phone-body">
      <PhoneBody />
      <div className="brand-phone-front">
        <div className="brand-phone-screen">
          <svg viewBox="0 0 200 90" className="absolute inset-x-0 top-0 w-full" focusable="false">
            <path d="M-4 40Q100 62 204 40" fill="none" stroke="#1d0a12" strokeOpacity="0.5" strokeWidth="0.8" />
            {FLAGS.map((color, i) => {
              const x = 9 + i * 38;
              const y = 41 + 9.5 * Math.sin(((x + 15) / 200) * Math.PI);
              return (
                <g key={i} transform={`translate(${x} ${y.toFixed(1)})`}>
                  <path d="M0 0h30v24q-3 5-6 0q-3 5-6 0q-3 5-6 0q-3 5-6 0q-3 5-6 0z" fill={color} />
                  <g fill="#fbf5ec">
                    <circle cx="15" cy="12" r="3" />
                    <circle cx="15" cy="5" r="1.7" />
                    <circle cx="15" cy="19" r="1.7" />
                    <circle cx="8" cy="12" r="1.7" />
                    <circle cx="22" cy="12" r="1.7" />
                  </g>
                </g>
              );
            })}
          </svg>
          <svg viewBox="0 0 200 210" className="brand-phone-bowl" focusable="false">
            <g fill="none" strokeWidth="13" strokeLinecap="round">
              <path d="M66 84c-9-14 7-24 0-40M126 84c-9-14 7-24 0-40" stroke="#e63a27" />
              <path d="M96 84c-11-18 9-34 0-58" stroke="#f6b93b" />
            </g>
            <path d="M148 106l34-52M164 106l28-43" stroke="#e63a27" strokeWidth="8" strokeLinecap="round" />
            <path d="M14 112h164a82 82 0 0 1-164 0z" fill="#e63a27" />
            <rect x="6" y="98" width="180" height="19" rx="9.5" fill="#f6b93b" />
          </svg>
          <p className="brand-phone-name display-tall">Antoja</p>
          <span className="brand-phone-island" />
        </div>
      </div>
    </div>
  </div>
);

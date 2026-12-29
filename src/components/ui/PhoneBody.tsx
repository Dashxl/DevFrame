// The solid part of a phone: its back and its two sides, with their buttons. It goes behind a flat front, inside an
// element with `transform-style: preserve-3d`, so the thickness is real from any angle. Its measures are the --depth,
// --radius and --metal variables of .phone-body in globals.css.
export const PhoneBody = () => (
  <>
    <span aria-hidden className="phone-back" />
    <span aria-hidden className="phone-side phone-side-left" />
    <span aria-hidden className="phone-side phone-side-right" />
  </>
);

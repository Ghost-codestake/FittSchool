import { Link } from 'react-router-dom';

// The logo image already includes the school name, so no separate text needed.
// On dark backgrounds (footer) we sit it on a white rounded chip so it stays legible.
export default function Brand({ onClick, light = false }) {
  return (
    <Link to="/" className="inline-flex items-center" onClick={onClick} aria-label="FITT Global School — home">
      <img
        src="/images/logo.png"
        alt="FITT Global School"
        className={`w-auto ${light ? 'h-12 rounded-lg ' : 'h-16'}`}
      />
    </Link>
  );
}

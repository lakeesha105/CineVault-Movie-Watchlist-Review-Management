import { Link } from "react-router-dom";

/** Small round/square icon control. Renders a <Link> when `to` is given, otherwise a <button>. */
export default function IconButton({ label, to, onClick, disabled, children, className = "" }) {
  const base = `inline-flex items-center justify-center transition-colors duration-state-change ${className}`;
  if (to) return <Link to={to} aria-label={label} title={label} className={base}>{children}</Link>;
  return <button type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled} className={base}>{children}</button>;
}

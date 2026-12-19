/** Responsive poster grid: 2 columns on mobile, 3 on tablet, 5 on wide desktop. */
export default function MovieGrid({ children, className = "" }) {
  return <section className={`grid grid-cols-2 items-stretch gap-gutter-md md:grid-cols-3 lg:gap-gutter-lg xl:grid-cols-5 ${className}`}>{children}</section>;
}

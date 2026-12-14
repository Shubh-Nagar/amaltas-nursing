/** Centered section title with the short gold underline. */
export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center mb-10">
      <h2 className="font-display text-3xl lg:text-4xl font-bold text-forest">{title}</h2>
      <div className="w-16 h-1 bg-gold rounded mx-auto mt-4" />
      {subtitle && <p className="text-slate mt-4 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}

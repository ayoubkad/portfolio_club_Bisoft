function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="mb-6 md:mb-8">
      <span className="pill">{label}</span>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-primary md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 max-w-3xl text-[15px] text-textBase/80 md:text-base">{subtitle}</p> : null}
    </div>
  );
}

export default SectionTitle;

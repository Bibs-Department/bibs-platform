export default function SectionIntro({ title, description }) {
  return (
    <section className="section-intro panel">
      <p className="eyebrow">Workspace Module</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

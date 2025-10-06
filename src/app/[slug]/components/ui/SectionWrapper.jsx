export default function SectionWrapper({ children, id, className = "" }) {
    return (
      <section id={id} className={`min-h-screen ${className}`}>
        {children}
      </section>
    );
  }  
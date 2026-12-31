import { services } from "../data/portfolio";

export default function Services() {
  return (
    <section className="inner-page services-page">
      <div className="page-heading">
        <p className="eyebrow">MY SERVICES</p>
        <h1>What I Can Do For You</h1>
        <p>Practical digital solutions for learning, local businesses and communities.</p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <article key={service.title}>
            <span className="service-icon">{service.icon}</span>
            <h2>{service.title}</h2>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <section className="inner-page contact-page">
      <div className="page-heading">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Let's Work Together</h1>
        <p>Tell me about your project and I’ll get back to you.</p>
      </div>
      <div className="contact-layout">
        <div className="contact-details">
          <div><span>✉</span><p><b>Email</b><small>Email available on request</small></p></div>
          <div><span>☎</span><p><b>Phone</b><small><a href="tel:+254798257057">+254 798 257 057</a></small></p></div>
          <div><span>GH</span><p><b>GitHub</b><small><a href="https://github.com/workspacemabele22-tech" target="_blank" rel="noreferrer">View GitHub profile</a></small></p></div>
        </div>
        <form onSubmit={(event) => event.preventDefault()}>
          <label>Name<input name="name" placeholder="Full name" required /></label>
          <label>Email<input name="email" type="email" placeholder="Email address" required /></label>
          <label className="message-field">Message<textarea name="message" placeholder="Tell me about your project" required /></label>
          <button className="button" type="submit">Send message <span>→</span></button>
        </form>
      </div>
    </section>
  );
}

import Head from 'next/head';

export default function ContactUs() {
  return (
    <>
      <Head><title>Contact Us — SHNGILILA</title></Head>
      <div className="py-5 bg-dark text-light">
        <div className="container" style={{ maxWidth: 600 }}>
          <h2 className="fw-bold mb-1">Contact Us</h2>
          <p className="text-secondary mb-4">Have a question? We'd love to hear from you.</p>

          <div className="card bg-dark border-secondary p-4">
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary small">Name</label>
              <input type="text" className="form-control bg-dark text-light border-secondary" placeholder="Your name" />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary small">Email</label>
              <input type="email" className="form-control bg-dark text-light border-secondary" placeholder="your@email.com" />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary small">Message</label>
              <textarea rows={4} className="form-control bg-dark text-light border-secondary" placeholder="Your message…" />
            </div>
            <button className="btn btn-primary fw-semibold">
              <i className="bi bi-send me-2" />Send Message
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

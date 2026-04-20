import { useState } from 'react';
import Head from 'next/head';

const contactInfo = [
  { icon: 'bi-envelope-fill', label: 'Email', value: 'support@nexshop.com', href: 'mailto:support@nexshop.com' },
  { icon: 'bi-telephone-fill', label: 'Phone', value: '+1 (800) 123-4567', href: 'tel:+18001234567' },
  { icon: 'bi-geo-alt-fill', label: 'Address', value: '123 Tech Avenue, San Francisco, CA 94107', href: '#' },
  { icon: 'bi-clock-fill', label: 'Hours', value: 'Mon–Fri, 9AM – 6PM PST', href: '#' },
];

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function ContactPage() {
  const [form, setForm]           = useState(EMPTY);
  const [errors, setErrors]       = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.subject.trim()) e.subject = 'Subject is required.';
    if (!form.message.trim()) e.message = 'Message is required.';
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); setForm(EMPTY); }, 1200);
  };

  return (
    <>
      <Head><title>Contact Us — NexShop</title></Head>

      <div className="py-5 bg-dark text-light">
        <div className="container" style={{ maxWidth: 1060 }}>

          {/* Header */}
          <div className="text-center mb-5">
            <p className="text-primary fw-semibold text-uppercase small mb-2">Get In Touch</p>
            <h1 className="fw-bold display-5 text-light">We'd Love to Hear From You</h1>
            <p className="text-secondary mx-auto" style={{ maxWidth: 500 }}>
              Have a question, feedback, or just want to say hello? Drop us a message and we'll get back to you within 24 hours.
            </p>
          </div>

          <div className="row g-4">

            {/* Contact info */}
            <div className="col-lg-4 d-flex flex-column gap-3">
              {contactInfo.map(({ icon, label, value, href }) => (
                <a key={label} href={href} className="text-decoration-none">
                  <div className="card bg-dark border-secondary p-3 d-flex flex-row align-items-center gap-3">
                    <div className="p-3 rounded-3 bg-primary bg-opacity-10 flex-shrink-0">
                      <i className={`bi ${icon} text-primary fs-5`} />
                    </div>
                    <div>
                      <div className="text-secondary small text-uppercase fw-semibold">{label}</div>
                      <div className="text-light fw-medium">{value}</div>
                    </div>
                  </div>
                </a>
              ))}

              {/* Social */}
              <div className="card bg-dark border-secondary p-3">
                <p className="text-secondary small text-uppercase fw-semibold mb-3">Follow Us</p>
                <div className="d-flex gap-3">
                  {[['bi-twitter-x', '#'], ['bi-instagram', '#'], ['bi-linkedin', '#'], ['bi-github', '#']].map(([icon, href]) => (
                    <a key={icon} href={href}
                      className="btn btn-outline-secondary d-flex align-items-center justify-content-center p-2"
                      style={{ width: 40, height: 40 }}>
                      <i className={`bi ${icon}`} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="col-lg-8">
              <div className="card bg-dark border-secondary p-4">
                {submitted ? (
                  <div className="text-center py-5">
                    <div className="bg-success bg-opacity-10 border border-success border-opacity-25 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                      style={{ width: 72, height: 72 }}>
                      <i className="bi bi-check-lg text-success fs-2" />
                    </div>
                    <h4 className="fw-bold text-light mb-2">Message Sent!</h4>
                    <p className="text-secondary mb-4">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} className="btn btn-primary fw-semibold px-4">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h5 className="fw-bold text-light mb-4">Send a Message</h5>
                    <form onSubmit={handleSubmit} noValidate>
                      <div className="row g-3 mb-3">
                        <div className="col-sm-6">
                          <label className="form-label fw-semibold text-secondary small">Full Name</label>
                          <input type="text" name="name" value={form.name} onChange={handleChange}
                            placeholder="Jane Doe"
                            className={`form-control bg-dark text-light border-secondary ${errors.name ? 'is-invalid' : ''}`} />
                          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                        </div>
                        <div className="col-sm-6">
                          <label className="form-label fw-semibold text-secondary small">Email Address</label>
                          <input type="email" name="email" value={form.email} onChange={handleChange}
                            placeholder="jane@example.com"
                            className={`form-control bg-dark text-light border-secondary ${errors.email ? 'is-invalid' : ''}`} />
                          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold text-secondary small">Subject</label>
                        <select name="subject" value={form.subject} onChange={handleChange}
                          className={`form-select bg-dark text-light border-secondary ${errors.subject ? 'is-invalid' : ''}`}>
                          <option value="">Select a subject…</option>
                          <option value="support">Product Support</option>
                          <option value="order">Order Inquiry</option>
                          <option value="return">Returns & Refunds</option>
                          <option value="partnership">Partnership</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
                      </div>

                      <div className="mb-4">
                        <label className="form-label fw-semibold text-secondary small">Message</label>
                        <textarea name="message" value={form.message} onChange={handleChange} rows={5}
                          placeholder="Tell us how we can help…"
                          className={`form-control bg-dark text-light border-secondary ${errors.message ? 'is-invalid' : ''}`} />
                        {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                      </div>

                      <button type="submit" disabled={loading} className="btn btn-primary w-100 fw-bold py-3 fs-6">
                        {loading
                          ? <><span className="spinner-border spinner-border-sm me-2" />Sending…</>
                          : <><i className="bi bi-send me-2" />Send Message</>}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

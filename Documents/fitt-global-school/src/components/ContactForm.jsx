import { useState } from 'react';
import Button from './ui/Button.jsx';

const empty = { name: '', email: '', phone: '', subject: '', message: '' };
const fieldClass =
  'w-full rounded-xl border-[1.5px] border-line bg-white px-4 py-3 text-[0.95rem] text-ink transition-all focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary-soft';
const labelClass = 'mb-1.5 block text-[0.86rem] font-semibold text-ink';

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    // Wire this up to your backend / email service.
    setSent(true);
    setForm(empty);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">Name</label>
          <input id="name" className={fieldClass} value={form.name} onChange={update('name')} placeholder="Your full name" />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">Email</label>
          <input id="email" type="email" className={fieldClass} value={form.email} onChange={update('email')} placeholder="you@example.com" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="phone">Phone Number</label>
          <input id="phone" className={fieldClass} value={form.phone} onChange={update('phone')} placeholder="+234 ..." />
        </div>
        <div>
          <label className={labelClass} htmlFor="subject">Subject</label>
          <input id="subject" className={fieldClass} value={form.subject} onChange={update('subject')} placeholder="Admissions enquiry" />
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="message">Message</label>
        <textarea id="message" className={`${fieldClass} min-h-[130px] resize-y`} value={form.message} onChange={update('message')} placeholder="How can we help you?" />
      </div>
      <Button onClick={submit} className="justify-self-start">Send Message</Button>
      {sent && (
        <div className="rounded-xl bg-primary-soft px-[18px] py-3.5 text-[0.92rem] font-semibold text-primary-dark">
          Thanks — your message has been received. We’ll be in touch shortly.
        </div>
      )}
    
    </div>
  );
}

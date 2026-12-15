import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import MaskText from "../components/MaskText";
import { LuIdCard } from "react-icons/lu";
import { profile } from "../constants";
import { useProfileCard } from "../components/profile/context";

const empty = { name: "", email: "", phone: "", query: "" };
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const Field = ({ id, label, optional, error, children }) => (
  <div>
    <label htmlFor={id} className="label flex justify-between text-ink">
      <span>{label}</span>
      {optional && <span className="text-ink-soft normal-case tracking-normal">optional</span>}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 text-sm font-medium text-[#B3330F]">
        {error}
      </p>
    )}
  </div>
);

const Contact = () => {
  const formRef = useRef(null);
  const { open: openProfile } = useProfileCard();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Please tell me your name.";
    if (!form.email.trim()) er.email = "I need an email to reply to.";
    else if (!emailOk(form.email.trim())) er.email = "That email doesn't look right.";
    if (!form.query.trim()) er.query = "Add a line about the role or project.";
    return er;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) {
      formRef.current?.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setForm(empty);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const inputProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <section id="contact" className="gutter scroll-mt-20 pt-24 md:pt-40">
      <div className="flex items-baseline justify-between border-t border-line pt-4">
        <p className="label">(06) Contact</p>
        <p className="label hidden md:block">Replies within a couple of days</p>
      </div>

      <MaskText
        as="h2"
        className="display mt-6 text-[clamp(3rem,9vw,10rem)]"
        lines={[
          <>Got a role</>,
          <>or a project?</>,
          <span className="serif-accent text-accent">Let's talk.</span>,
        ]}
      />

      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="max-w-[34ch] text-lg leading-relaxed text-ink-soft">
            Tell me about the team, the problem and the timeline. I'm based in {profile.location}.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="link-draw mt-8 inline-block break-all font-display text-2xl font-bold tracking-tight md:text-3xl"
          >
            {profile.email}
          </a>
          <button type="button" onClick={openProfile} className="btn btn-ghost mt-6">
            <LuIdCard className="size-5" aria-hidden /> View profile card
          </button>
          <ul className="mt-6 space-y-2">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-draw text-lg font-semibold">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-draw text-lg font-semibold">
                GitHub ↗
              </a>
            </li>
          </ul>
        </div>

        <form ref={formRef} onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-8 md:col-span-7 md:col-start-6 md:grid-cols-2">
          <Field id="contact-name" label="Name" error={errors.name}>
            <input type="text" autoComplete="name" placeholder="Jane Doe" className="field" {...inputProps("name")} />
          </Field>
          <Field id="contact-email" label="Email" error={errors.email}>
            <input type="email" autoComplete="email" placeholder="jane@company.com" className="field" {...inputProps("email")} />
          </Field>
          <div className="md:col-span-2">
            <Field id="contact-phone" label="Phone" optional>
              <input type="tel" autoComplete="tel" placeholder="+1 234 567 890" className="field" {...inputProps("phone")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field id="contact-query" label="Message" error={errors.query}>
              <textarea
                rows={4}
                placeholder="The role, the project, the timeline…"
                className="field resize-none"
                {...inputProps("query")}
              />
            </Field>
          </div>

          <div className="flex flex-col items-start gap-4 md:col-span-2 sm:flex-row sm:items-center">
            <button type="submit" disabled={status === "sending"} className="btn btn-ink disabled:cursor-wait disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send message"} <span aria-hidden>→</span>
            </button>
            <p role="status" aria-live="polite" className="text-base font-medium">
              {status === "sent" && "Thanks, your message is on its way. I'll reply soon."}
              {status === "failed" && (
                <span className="text-[#B3330F]">Something went wrong sending that. Please try again, or reach me on LinkedIn.</span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;

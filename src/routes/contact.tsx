import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/art-gallery";
import { pageHead, services, studioEmail } from "@/lib/art-content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Start a Conversation",
      "Tell Art Visionary Pixel about your creative project, brand visuals or artwork enquiry.",
    ),
  component: Contact,
});
const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  subject: z.string().trim().min(1, "Please add a subject").max(150),
  service: z.string().max(100),
  message: z.string().trim().min(1, "Please describe your project").max(3000),
});
function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);
  function compose(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const result = schema.safeParse(raw);
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      setOpened(false);
      return;
    }
    setErrors({});
    const d = result.data;
    const body = `Name: ${d.name}\nEmail: ${d.email}\nProject type: ${d.service || "Not specified"}\n\n${d.message}\n`;
    window.location.href = `mailto:${studioEmail}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="text-sm text-destructive mt-1">
        {errors[k]}
      </p>
    ) : null;
  return (
    <main className="inner-page">
      <div className="contact-grid">
        <div>
          <PageIntro eyebrow="Start a conversation" title="Let's make something extraordinary.">
            Tell us about your vision. A new world, a distinctive brand, or an idea that doesn't
            quite fit a box—we'd love to hear it.
          </PageIntro>
          <div className="border-t border-border pt-7">
            <span className="art-meta">PROJECT ENQUIRIES</span>
            <p className="mt-4 break-all">
              <a className="text-primary underline underline-offset-4" href={`mailto:${studioEmail}`}>
                {studioEmail}
              </a>
            </p>
            <p className="body-copy mt-4">
              The form prepares an email addressed to the studio in your own email app — you
              review it and press send there. If nothing opens, write to the address above.
            </p>
          </div>
        </div>
        <form className="enquiry-form" onSubmit={compose} noValidate>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" required maxLength={100} placeholder="Full name" aria-invalid={!!errors["name"]} />
            {err("name")}
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required maxLength={255} placeholder="you@example.com" aria-invalid={!!errors["email"]} />
            {err("email")}
          </div>
          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" required maxLength={150} placeholder="e.g. Brand visuals for a launch" aria-invalid={!!errors["subject"]} />
            {err("subject")}
          </div>
          <div className="field">
            <label htmlFor="service">What do you have in mind? (optional)</label>
            <select id="service" name="service" defaultValue="">
              <option value="">Select a project type</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
              <option>Artwork / collector enquiry</option>
              <option>Other creative project</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="message">Your message</label>
            <textarea id="message" name="message" rows={6} required maxLength={3000} placeholder="Your idea, goals, timeline, and anything else you'd like to share." aria-invalid={!!errors["message"]} />
            {err("message")}
          </div>
          <Button variant="editorial" type="submit">
            Open email to the studio <Mail />
          </Button>
          <p role="status" className={opened ? "text-primary text-sm" : "art-meta"}>
            {opened
              ? "Your email app should now show a message to the studio — press send there to deliver it. Nothing has been sent from this website."
              : "OPENS YOUR EMAIL APP · YOU SEND IT YOURSELF"}
          </p>
          {opened && (
            <p className="text-sm text-muted-foreground">
              Didn't open? Email{" "}
              <a className="text-primary underline" href={`mailto:${studioEmail}`}>{studioEmail}</a>{" "}
              directly.
            </p>
          )}
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <ArrowUpRight className="size-3" /> Independent studio. Open to extraordinary ideas.
          </div>
        </form>
      </div>
    </main>
  );
}

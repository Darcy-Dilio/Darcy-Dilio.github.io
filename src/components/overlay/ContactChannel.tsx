"use client";

import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { WiiButton } from "@/components/ui/WiiButton";
import { WiiPanel } from "@/components/ui/WiiPanel";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { useSound } from "@/lib/sound";
import type { Channel } from "@/types/portfolio";

interface ContactFields {
  name: string;
  email: string;
  message: string;
}

type FieldName = keyof ContactFields;
type CopyState = "idle" | "copied" | "failed";

const fieldClasses = (invalid: boolean) =>
  cn(
    "w-full rounded-[7px] border bg-white px-3 py-2.5 text-[12.5px] font-semibold text-[#4f6068] shadow-[inset_0_2px_4px_rgba(55,75,88,.06)] outline-none transition placeholder:font-medium placeholder:text-[#aab4b9] focus:border-[#4dbfe6] focus:ring-2 focus:ring-[#8fd9ef]/40",
    invalid ? "border-[#d98276]" : "border-[#c4d0d6]",
  );

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#819097]"
    >
      {children}
    </label>
  );
}

export function ContactChannel({ channel }: { channel: Channel }) {
  const [fields, setFields] = useState<ContactFields>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<FieldName, string>>
  >({});
  const [status, setStatus] = useState<"idle" | "ready">("idle");
  const [mailtoHref, setMailtoHref] = useState("");
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const copyTimer = useRef<number | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const { play } = useSound();

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (status === "ready") {
      successRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  const updateField = (field: FieldName, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Record<FieldName, string>> = {};
    if (!fields.name.trim()) {
      nextErrors.name = "Tell me who you are.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      nextErrors.email = "That email address doesn't look right.";
    }
    if (fields.message.trim().length < 10) {
      nextErrors.message = "A little more detail, please (10+ characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      play("error");
      return;
    }

    const subject = `Portfolio note from ${fields.name.trim()}`;
    const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setMailtoHref(href);
    setStatus("ready");
    window.location.href = href;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyState("copied");
      play("toggle");
    } catch {
      setCopyState("failed");
    }

    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 2200);
  };

  const resetForm = () => {
    setFields({ name: "", email: "", message: "" });
    setErrors({});
    setStatus("idle");
    setMailtoHref("");
    window.requestAnimationFrame(() => nameRef.current?.focus());
  };

  const directLinks = site.socials.filter(
    (social) => social.label !== "Email",
  );

  return (
    <article className="mx-auto w-full max-w-[1040px] px-4 py-6 md:px-8 md:py-9 lg:py-10">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="min-w-0">
          <p className="channel-eyebrow">
            Channel {channel.number} · Message board
          </p>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#3c4a51]">
            Send me a note.
          </h2>
          <p className="mt-2.5 max-w-[46ch] text-[13px] leading-relaxed text-[#5f6e76]">
            A project, a role, a question, or a half-formed idea — all welcome.
            I read everything and reply to the messages that have a way to reply
            back.
          </p>

          <div className="mt-5 rounded-[10px] border border-[#cbd7dd] bg-white p-3 shadow-[inset_0_1px_0_#fff,0_2px_6px_-4px_rgba(50,75,90,.15)]">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#d3e6ed] bg-[#eff8fb] text-[#2aa6d8]">
                <Mail size={17} strokeWidth={2.1} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#9ba7ad]">
                  Email
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="block truncate text-[12px] font-extrabold text-[#556770] transition hover:text-[#1b9dcf]"
                >
                  {site.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#c8d4d9] bg-[linear-gradient(180deg,#fff,#eef2f4)] text-[#7a8a92] shadow-[inset_0_1px_0_#fff,0_1px_1px_rgba(50,70,80,.15)] transition hover:text-[#1b9dcf] active:translate-y-[1px]"
              >
                {copyState === "copied" ? (
                  <Check size={14} strokeWidth={2.6} aria-hidden />
                ) : (
                  <Copy size={14} strokeWidth={2.2} aria-hidden />
                )}
              </button>
            </div>
            <p
              className={cn(
                "mt-1.5 text-[9px] font-bold",
                copyState === "copied"
                  ? "text-[#3a9b6b]"
                  : copyState === "failed"
                    ? "text-[#b46355]"
                    : "text-[#a5b0b5]",
              )}
              aria-live="polite"
            >
              {copyState === "copied"
                ? "Copied to clipboard."
                : copyState === "failed"
                  ? "Couldn't copy — select the address above."
                  : "Direct line. No form service in the middle."}
            </p>
          </div>

          <div className="mt-3 grid gap-2">
            {directLinks.map((link) => {
              const LinkIcon = link.icon;
              const external = link.href.startsWith("http");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer noopener" : undefined}
                  onPointerEnter={() => play("hover")}
                  className="group flex items-center gap-3 rounded-[9px] border border-[#cbd7dd] bg-white px-3 py-2.5 shadow-[inset_0_1px_0_#fff] transition hover:-translate-y-[1px] hover:border-[#84cee6] hover:shadow-[0_4px_10px_-6px_rgba(40,140,175,.35)]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#dbe6ea] bg-[#f6f9fa] text-[#6d848e] transition group-hover:text-[#1b9dcf]">
                    <LinkIcon size={14} strokeWidth={2.2} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#9ba7ad]">
                      {link.label}
                    </span>
                    <span className="block truncate text-[10.5px] font-extrabold text-[#5d6e77]">
                      {link.handle}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="ml-auto shrink-0 text-[#a2aeb4] transition group-hover:-translate-y-[1px] group-hover:translate-x-[1px] group-hover:text-[#1b9dcf]"
                    aria-hidden
                  />
                </a>
              );
            })}
          </div>

          <div className="mt-4 rounded-[10px] border border-[#d3dfe4] bg-[linear-gradient(180deg,#fdfefe,#f0f5f6)] p-3.5 shadow-[inset_0_1px_0_#fff]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42b87c] shadow-[0_0_0_2px_rgba(66,184,124,.16)]" />
              <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#678078]">
                {site.availability}
              </p>
            </div>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-[#7b898f]">
              Product work, design systems, or a small thing that needs to ship.
              Replies usually within two days.
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {site.currentFocus.slice(0, 3).map((focus) => (
                <span
                  key={focus}
                  className="rounded-full border border-[#d6e3e7] bg-white px-2 py-0.5 text-[8.5px] font-bold text-[#83959d]"
                >
                  {focus}
                </span>
              ))}
            </div>
          </div>
        </div>

        <WiiPanel
          title={status === "ready" ? "Message ready" : "New message"}
          icon={Send}
          className="lg:sticky lg:top-4"
        >
          <p className="sr-only" role="status">
            {status === "ready"
              ? "Your message is ready. Your mail app should open with the message filled in."
              : ""}
          </p>
          {status === "ready" ? (
            <div
              ref={successRef}
              tabIndex={-1}
              className="py-4 text-center"
            >
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#a9dcc6] bg-[#effaf4] text-[#36a96c] shadow-[inset_0_1px_0_rgba(255,255,255,.8)]">
                <Check size={27} strokeWidth={2.4} aria-hidden />
              </div>
              <h4 className="mt-3 text-[18px] font-extrabold tracking-[-0.01em] text-[#4a5b53]">
                Your message is ready.
              </h4>
              <p className="mx-auto mt-1.5 max-w-[38ch] text-[11px] leading-relaxed text-[#7b8a83]">
                Your mail app should be open with the message filled in. If
                nothing happened, use the button below — or write to{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-bold text-[#2494b9] underline decoration-[#b9dce8] underline-offset-2"
                >
                  {site.email}
                </a>
                .
              </p>
              <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
                <WiiButton
                  variant="primary"
                  icon={Mail}
                  href={mailtoHref}
                >
                  Open mail app
                </WiiButton>
                <WiiButton variant="ghost" onClick={resetForm}>
                  Write another
                </WiiButton>
              </div>
              <p className="mt-3 text-[8px] font-bold uppercase tracking-[0.14em] text-[#a3ada7]">
                Sending to {site.email}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="contact-name">Your name</FieldLabel>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Mii name"
                    value={fields.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className={fieldClasses(Boolean(errors.name))}
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1 text-[9.5px] font-bold text-[#bf5e51]"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <FieldLabel htmlFor="contact-email">Your email</FieldLabel>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={fields.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className={fieldClasses(Boolean(errors.email))}
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1 text-[9.5px] font-bold text-[#bf5e51]"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="What are you working on?"
                  value={fields.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={cn(fieldClasses(Boolean(errors.message)), "resize-y")}
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1 text-[9.5px] font-bold text-[#bf5e51]"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <WiiButton
                type="submit"
                variant="primary"
                icon={Send}
                className="w-full"
              >
                Send message
              </WiiButton>

              <p className="flex items-start gap-1.5 text-[9px] leading-relaxed text-[#9aa6ab]">
                <Mail size={11} className="mt-[1px] shrink-0" aria-hidden />
                This opens your own mail app with the message ready to send.
                Nothing is stored on this site.
              </p>
            </form>
          )}
        </WiiPanel>
      </div>
    </article>
  );
}

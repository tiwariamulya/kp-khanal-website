"use client"
import { useState } from "react"
import { site } from "@/lib/content"

type Status = "idle" | "sending" | "sent" | "email" | "error"

/** Sends to NEXT_PUBLIC_FORM_ENDPOINT when set, otherwise opens the visitor's email app. */
function Form({ subject, button, inline, children }: { subject: string; button: string; inline?: boolean; children: React.ReactNode }) {
  const [status, setStatus] = useState<Status>("idle")
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data: Record<string, string> = {}
    new FormData(form).forEach((v, k) => { if (String(v)) data[k] = data[k] ? `${data[k]}, ${v}` : String(v) })
    if (!site.formEndpoint) {
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n")
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus("email")
      return
    }
    setStatus("sending")
    try {
      const res = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ form: subject, ...data }) })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus("sent")
    } catch { setStatus("error") }
  }
  const message = { idle: "", sending: "", sent: "Thank you. Your details have been sent.", email: "Your email app should open with the details filled in. Press send there to finish.", error: `Could not send. Please try again or email ${site.email}.` }[status]
  return (
    <form onSubmit={submit} className={inline ? "" : "grid gap-6"}>
      {inline ? <div className="flex gap-2">{children}<button disabled={status === "sending"} className="btn btn-primary !h-8 !rounded-lg">{button}</button></div>
        : <>{children}<div><button disabled={status === "sending"} className="btn btn-primary !rounded-xl disabled:opacity-60">{status === "sending" ? "Sending…" : button}</button></div></>}
      <p role="status" className={`text-sm ${message ? "mt-2" : ""} ${status === "error" ? "text-red-700" : "text-body"}`}>{message}</p>
    </form>
  )
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <label className="block text-sm font-medium">{label}<input name={label} required className="field mt-2 font-normal" {...props} /></label>
}
function Area({ label, placeholder }: { label: string; placeholder: string }) {
  return <label className="block text-sm font-medium">{label}<textarea name={label} required rows={5} placeholder={placeholder} className="field mt-2 block font-normal" /></label>
}
const NameEmail = () => <div className="grid gap-6 sm:grid-cols-2 sm:gap-4"><Field label="Full Name" placeholder="Your full name" autoComplete="name" /><Field label="Email" type="email" placeholder="you@example.com" autoComplete="email" /></div>

export function MeetingForm() {
  return (
    <Form subject="Meeting request" button="Submit Request">
      <NameEmail />
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4"><Field label="Phone" type="tel" placeholder="+977" autoComplete="tel" /><Field label="Preferred Date" type="date" /></div>
      <label className="block text-sm font-medium">Purpose of Meeting
        <select name="Purpose of Meeting" required defaultValue="" className="field mt-2 font-normal">
          <option value="" disabled>Select a purpose</option>
          {["Constituency Issue", "Policy Discussion", "Media / Press", "Community Event Invitation", "Other"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <fieldset><legend className="font-medium">Preferred Format</legend>
        <div className="mt-2 flex gap-4 text-sm">{["In Person", "Virtual Call"].map((o, i) => <label key={o} className="flex items-center gap-2"><input type="radio" name="Preferred Format" value={o} defaultChecked={i === 0} className="size-4 accent-primary" />{o}</label>)}</div>
      </fieldset>
      <Area label="Details" placeholder="Share the details of your request" />
    </Form>
  )
}

export function ContactForm() {
  return (
    <Form subject="Website message" button="Send Message">
      <NameEmail />
      <fieldset><legend className="text-sm font-medium">Topic</legend>
        <div className="mt-2 flex flex-wrap gap-2">{["General Inquiry", "Constituency Issue", "Media", "Feedback"].map((o, i) => (
          <label key={o} className="cursor-pointer rounded-full border border-line px-4 py-1 text-sm font-medium has-checked:bg-chip has-focus-visible:outline-2 has-focus-visible:outline-primary"><input type="radio" name="Topic" value={o} defaultChecked={i === 0} className="sr-only" />{o}</label>
        ))}</div>
      </fieldset>
      <Area label="Message" placeholder="How can we help?" />
    </Form>
  )
}

export function VolunteerForm() {
  return (
    <Form subject="Volunteer sign-up" button="Sign Up to Volunteer">
      <NameEmail />
      <Field label="Constituency / Location" placeholder="e.g. Kailali-2, Tikapur" />
      <fieldset><legend className="font-medium">Areas of Interest</legend><p className="text-sm text-body">Select all that apply.</p>
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">{["Campaign Organizing", "Clean Kasthamandap Cleanup Drives", "Youth Mentorship", "Maina Devi Foundation Support"].map((o) => <label key={o} className="flex items-center gap-2"><input type="checkbox" name="Areas of Interest" value={o} className="size-4 shrink-0 accent-primary" />{o}</label>)}</div>
      </fieldset>
    </Form>
  )
}

export function SubscribeForm() {
  return <Form inline subject="Newsletter subscription" button="Subscribe"><input name="Email" type="email" required aria-label="Email address" placeholder="Your email address" className="field min-w-0 flex-1" /></Form>
}

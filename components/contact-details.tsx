import { Mail, MapPin, Phone } from "lucide-react"
import { site } from "@/lib/content"
export function ContactDetails() {
  return (
    <ul className="mt-4 grid gap-3 text-sm text-body">
      <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{site.address}</li>
      <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{site.phone}</li>
      <li className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{site.email}</li>
    </ul>
  )
}

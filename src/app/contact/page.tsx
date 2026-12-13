import { ContactForm } from './ContactForm'
export const metadata = { title: 'Contact' }
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">Contact</h1>
      <p className="mt-4 text-muted-foreground">Have a question or want to work together? Send me a message.</p>
      <ContactForm />
    </div>
  )
}

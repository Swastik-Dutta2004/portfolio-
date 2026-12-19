"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { FaLinkedinIn } from "react-icons/fa6"
import { SiGithub } from "react-icons/si"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { SectionHeading } from "@/components/sections/section-heading"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { contact, site } from "@/data/portfolio"
import { gsap, registerGsap } from "@/lib/gsap"

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(10, "Tell me a little more — at least 10 characters."),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function Contact() {
  const root = useRef<HTMLElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: { name: "", email: "", message: "" },
  })

  useGSAP(
    () => {
      registerGsap()

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = gsap.from(".contact-reveal", {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 78%",
            once: true,
          },
        })

        return () => reveal.kill()
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  function onSubmit(values: ContactFormValues) {
    const subject = encodeURIComponent(`Portfolio inquiry from ${values.name}`)
    const body = encodeURIComponent(
      `${values.message}\n\n— ${values.name}\n${values.email}`
    )

    window.location.assign(`mailto:${site.email}?subject=${subject}&body=${body}`)

    toast.success("Email draft opened", {
      description: "Send it when you're ready and I'll get back to you soon.",
    })
    reset()
  }

  return (
    <section ref={root} id="contact" className="section-pad scroll-mt-24 border-t border-border">
      <div className="page-shell">
        <div className="contact-reveal">
          <SectionHeading
            eyebrow="05 / Contact"
            title="Let's build something dependable."
            description={contact.intro}
            align="center"
          />
        </div>

        <div className="contact-reveal mt-14 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <Card className="surface-raised rounded-xl">
            <CardContent className="py-8 md:py-10">
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                <FieldGroup>
                  <Field data-invalid={errors.name ? true : undefined}>
                    <FieldLabel htmlFor="contact-name">Name</FieldLabel>
                    <Input
                      id="contact-name"
                      placeholder="Your name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      {...register("name")}
                    />
                    <FieldDescription>{"I'll use this to address my reply."}</FieldDescription>
                    <FieldError id="contact-name-error" errors={[errors.name]} />
                  </Field>

                  <Field data-invalid={errors.email ? true : undefined}>
                    <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      {...register("email")}
                    />
                    <FieldError id="contact-email-error" errors={[errors.email]} />
                  </Field>

                  <Field data-invalid={errors.message ? true : undefined}>
                    <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell me about the product, problem, or timeline."
                      rows={6}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      {...register("message")}
                    />
                    <FieldError id="contact-message-error" errors={[errors.message]} />
                  </Field>
                </FieldGroup>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    This form opens a prefilled email in your mail app. No data is sent to a server.
                  </p>
                  <Button type="submit" size="lg" disabled={isSubmitting} className="rounded-full">
                    Open email draft
                    <ArrowUpRight aria-hidden="true" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="contact-reveal flex flex-col gap-4">
            <Card className="surface-raised rounded-xl">
              <CardContent className="flex flex-col gap-5 py-7">
                <p className="eyebrow">Direct lines</p>

                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-start gap-4 rounded-lg p-2 -m-2 transition-colors hover:bg-muted"
                >
                  <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Email</span>
                    <span className="break-all text-sm text-muted-foreground group-hover:text-foreground">
                      {site.email}
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                  className="group flex items-start gap-4 rounded-lg p-2 -m-2 transition-colors hover:bg-muted"
                >
                  <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Phone</span>
                    <span className="text-sm text-muted-foreground group-hover:text-foreground">
                      {site.phone}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4 p-2 -m-2">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Based in</span>
                    <span className="text-sm text-muted-foreground">{site.location}</span>
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="surface-raised rounded-xl">
              <CardContent className="flex flex-col gap-4 py-7">
                <p className="eyebrow">Elsewhere</p>
                {site.socials.map((social, index) => {
                  const Icon = index === 0 ? SiGithub : FaLinkedinIn
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-lg p-2 -m-2 transition-colors hover:bg-muted"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="size-5 text-primary" aria-hidden="true" />
                        <span className="text-sm font-medium">{social.label}</span>
                      </span>
                      <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground group-hover:text-foreground">
                        {social.handle}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  )
                })}
                <p className="mt-2 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  {contact.note}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

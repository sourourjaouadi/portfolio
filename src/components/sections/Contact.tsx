"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { contact, siteConfig } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  const linkedIn = siteConfig.links.find((link) => link.label === "LinkedIn");
  const github = siteConfig.links.find((link) => link.label === "GitHub");

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {contact.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">{contact.description}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5">
              <h3 className="text-lg font-semibold text-foreground">Direct channels</h3>
              <div className="mt-5 space-y-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                    {siteConfig.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-primary">
                    {siteConfig.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{siteConfig.location}</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5">
              <h3 className="text-lg font-semibold text-foreground">Connect</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {linkedIn ? (
                  <Button asChild variant="outline" size="sm">
                    <a href={linkedIn.href} target="_blank" rel="noreferrer">
                      <Linkedin className="mr-2 h-4 w-4" />
                      LinkedIn
                    </a>
                  </Button>
                ) : null}
                {github ? (
                  <Button asChild variant="outline" size="sm">
                    <a href={github.href} target="_blank" rel="noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5"
          >
            <h3 className="text-lg font-semibold text-foreground">Send a message</h3>
            <form className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input name="name" placeholder="Name" required />
                <Input name="email" type="email" placeholder="Email" required />
              </div>
              <Input name="subject" placeholder="Subject" />
              <Textarea name="message" placeholder="Tell me about your project..." rows={6} />
              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
              <p className="text-xs text-muted-foreground">
                This form is a visual placeholder. Connect via email or LinkedIn for a quick reply.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

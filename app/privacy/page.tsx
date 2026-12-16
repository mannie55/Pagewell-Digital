import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { contactDetails, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy & cookies",
  description: `How ${site.name} handles what you send through the contact form, which cookies the site uses, and how to reach us about your data.`,
  alternates: { canonical: "/privacy" },
};

const updated = "December 2026";

// Kept in step with the site as built: lib/enquiry.ts (form fields),
// app/actions/contact.ts (sent by email) and lib/cookie-consent.ts (the one
// thing stored in the browser). Update this page when any of them change.
const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>
          When you send an enquiry through our contact form, we receive your
          name, email address and the services you’re interested in, plus
          anything else you choose to add: your company, website, WhatsApp
          number and timeline.
        </p>
        <p>
          We don’t ask for anything else, and we don’t buy or rent contact
          lists.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <>
        <p>
          Your enquiry reaches us as an email, sent by our email provider. We
          use it only to reply to you and, if we work together, to run the
          project. We never sell your details or share them for anyone else’s
          marketing.
        </p>
        <p>
          We keep enquiries for as long as we need them to talk with you, and
          delete them when you ask.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <>
        <p>
          Today the site only remembers your cookie choice, saved in your own
          browser so the banner doesn’t ask again. It sets no analytics or
          advertising cookies.
        </p>
        <p>
          If we add analytics later to see which pages help visitors, it will
          load only if you’ve allowed analytics cookies. You can change your
          mind at any time by clearing this site’s data in your browser; the
          banner will ask again on your next visit.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <p>
        You can ask us what we hold about you, ask us to correct it, or ask us
        to delete it. Email us and we’ll reply within a few working days.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader
        crumbs={[{ label: "Privacy & cookies" }]}
        cta={false}
        title="Privacy & cookies"
        intro="What we collect, why, and the cookies this site uses. Short and plain."
      />
      <div className="container-page pb-14 md:pb-28">
        <div className="flex max-w-2xl flex-col gap-10 md:gap-14">
          {sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-heading`}
              className="flex scroll-mt-24 flex-col gap-4"
            >
              <h2 id={`${s.id}-heading`} className="heading-h5 font-sans">
                {s.title}
              </h2>
              <div className="text-regular text-soft flex flex-col gap-4">
                {s.body}
              </div>
            </section>
          ))}
          <section
            id="data-contact"
            aria-labelledby="data-contact-heading"
            className="border-border flex flex-col gap-4 border-t pt-10"
          >
            <h2 id="data-contact-heading" className="heading-h5 font-sans">
              Questions about your data
            </h2>
            <p className="text-regular text-soft">
              Email{" "}
              <a
                href={`mailto:${contactDetails.email}`}
                className="text-neutral-darkest underline underline-offset-4 wrap-anywhere"
              >
                {contactDetails.email}
              </a>
              .
            </p>
            <p className="text-small text-muted">Last updated {updated}.</p>
          </section>
        </div>
      </div>
    </main>
  );
}

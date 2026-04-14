"use client";

import ScrollReveal from "./ScrollReveal";

const copy = {
  en: {
    headline: "YOU'LL FIND US.",
    address: "Ul. U Pilama 1, 20000 Dubrovnik",
    hours: "Mon–Sun 08:00–22:00",
    hoursLabel: "Open daily",
    phoneLabel: "Call us",
    directions:
      "2 minutes from Pile Gate. You'll smell us before you see us.",
    addressLabel: "Address",
  },
  hr: {
    headline: "PRONAĐI NAS.",
    address: "Ul. U Pilama 1, 20000 Dubrovnik",
    hours: "Pon–Ned 08:00–22:00",
    hoursLabel: "Otvoreno svaki dan",
    phoneLabel: "Nazovite nas",
    directions:
      "2 minute od Vrata od Pila. Osjetit ćete nas prije nego nas vidite.",
    addressLabel: "Adresa",
  },
};

export default function FindUs({ lang }: { lang: "en" | "hr" }) {
  const t = copy[lang];

  return (
    <section id="find-us" className="bg-bg px-3 py-12 md:py-16">
      <div className="mx-auto grid max-w-[1280px] gap-8 md:grid-cols-2 md:gap-12">
        {/* Info */}
        <div className="flex flex-col justify-center">
          <ScrollReveal animation="slide-left" duration={800}>
            <h2 className="font-display text-headline uppercase text-text-primary">
              {t.headline}
            </h2>
          </ScrollReveal>

          <dl className="mt-6 space-y-4">
            <ScrollReveal animation="fade-up" delay={100}>
              <div>
                <dt className="font-body text-xs uppercase tracking-[0.1em] text-text-muted">
                  {t.addressLabel}
                </dt>
                <dd className="mt-[4px] font-body text-body text-text-primary">
                  {t.address}
                </dd>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={200}>
              <div>
                <dt className="font-body text-xs uppercase tracking-[0.1em] text-text-muted">
                  {t.hoursLabel}
                </dt>
                <dd className="mt-[4px] font-body text-body text-text-primary">
                  {t.hours}
                </dd>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={300}>
              <div>
                <dt className="font-body text-xs uppercase tracking-[0.1em] text-text-muted">
                  {t.phoneLabel}
                </dt>
                <dd className="mt-[4px]">
                  <a
                    href="tel:+38520425632"
                    className="font-body text-body text-accent transition-colors hover:text-accent-dim"
                  >
                    +385 20 425 632
                  </a>
                </dd>
              </div>
            </ScrollReveal>
          </dl>

          <ScrollReveal animation="split-rise" delay={400}>
            <p className="mt-6 font-body text-sm italic text-text-muted">
              {t.directions}
            </p>
          </ScrollReveal>
        </div>

        {/* Map */}
        <ScrollReveal animation="scale-up" delay={200} duration={900}>
          <div className="overflow-hidden" style={{ borderRadius: "4px" }}>
            <iframe
              title="Burger Bar JOJO location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1446.7!2d18.1035!3d42.6424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134c0b29f5eb26f1%3A0x2b20e67c0fde9e8a!2sBurger%20bar%20Jojo!5e0!3m2!1sen!2shr!4v1"
              width="100%"
              height="400"
              style={{
                border: "1px solid #2a2a2a",
                filter: "grayscale(1) invert(1)",
                borderRadius: "4px",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

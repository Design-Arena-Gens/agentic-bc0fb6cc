import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { plants, services, testimonials, tips } from "@/data/plants";

const iconPaths: Record<string, ReactNode> = {
  palette: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
      <path
        d="M12 3a9 9 0 0 0-9 9c0 5.2 4 8.5 8.3 8.5 2.2 0 3.7-.7 4.2-2.2.6-1.7-.4-3-1.9-3.6 1.2-.3 2.2-1.6 2.2-2.9A9 9 0 0 0 12 3Z"
        fill="currentColor"
      />
      <circle cx="8" cy="10" r="1.2" fill="#fff" />
      <circle cx="12" cy="8" r="1.2" fill="#fff" />
      <circle cx="16" cy="10" r="1.2" fill="#fff" />
      <circle cx="14" cy="14" r="1.2" fill="#fff" />
    </svg>
  ),
  stethoscope: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
      <path
        d="M7 2a1 1 0 0 0-1 1v5a4 4 0 1 0 8 0V3a1 1 0 0 0-2 0v5a2 2 0 1 1-4 0V3a1 1 0 0 0-1-1Z"
        fill="currentColor"
      />
      <path
        d="M18 11a3 3 0 0 0-3 3v2a3 3 0 0 0 6 0v-2a3 3 0 0 0-3-3Zm0 2a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1ZM11 13a1 1 0 0 0-1 1v1.5c0 3.5 2.8 6.5 6.3 6.5a1 1 0 0 0 0-2c-2.4 0-4.3-2-4.3-4.5V14a1 1 0 0 0-1-1Z"
        fill="currentColor"
      />
    </svg>
  ),
  sprout: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
      <path
        d="M12 2a8 8 0 0 0-8 8v.5c3.3.7 5.7.5 8-1.1V22a1 1 0 0 0 2 0v-8.6c1.6 1.3 3.5 1.8 6 .9.6-.2 1-.8 1-1.4V10a8 8 0 0 0-8-8Zm0 2a6 6 0 0 1 6 6v.4c-1.6.3-2.8.1-3.9-.7a1 1 0 0 0-1.1-.1 8.5 8.5 0 0 1-7 1.1V10a6 6 0 0 1 6-6Z"
        fill="currentColor"
      />
    </svg>
  ),
  leaf: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
      <path
        d="M20.9 4.6c-3.6-3.6-11.5-1.5-15.8 2.8-4.2 4.3-6.3 12.2-2.7 15.8 3.5 3.6 11.4 1.5 15.7-2.8 4.4-4.3 6.5-12.2 2.8-15.8ZM9 18.4l-3.4 1-.9-.9 1-3.4L9 18.4Zm2.1-1.2-4.3-4.4c3.2-3.7 8.7-6 11.2-5.3-1.2 3.2-3.5 8.5-6.9 11.5Z"
        fill="currentColor"
      />
    </svg>
  ),
};

export default function Home() {
  return (
    <div className="bg-emerald-50">
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-24 px-6 pb-32 pt-24 sm:px-12 lg:px-16">
        <div className="absolute inset-x-0 -top-10 -z-10 h-80 bg-gradient-to-b from-emerald-200/60 via-teal-100/40 to-transparent blur-2xl" />

        <Hero />

        <section className="grid gap-12 lg:grid-cols-[2fr,1fr] lg:items-center">
          <div className="space-y-10">
            <SectionHeading
              eyebrow="Services"
              title="Everything you need to grow a flourishing indoor jungle"
              description="Whether you are styling a boutique or caring for your first plant, our specialists guide you at every stage of the journey."
            />
            <div className="grid gap-6 sm:grid-cols-2">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-3xl border border-emerald-100 bg-white/80 p-6 shadow-sm shadow-emerald-100 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                    {iconPaths[service.icon]}
                  </div>
                  <h3 className="text-lg font-semibold text-emerald-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-700">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[40px] border border-emerald-100 bg-gradient-to-b from-emerald-100 via-white to-emerald-50 p-8 shadow-lg shadow-emerald-100">
            <h3 className="text-xl font-semibold text-emerald-950">
              Visit Fern &amp; Frond
            </h3>
            <p className="mt-4 text-sm leading-6 text-emerald-700">
              214 Bloom Street, Suite 102
              <br />
              Portland, Oregon
            </p>
            <div className="mt-6 space-y-4 text-sm text-emerald-800">
              <p>
                <strong className="font-semibold">Weekdays:</strong> 10am – 6pm
              </p>
              <p>
                <strong className="font-semibold">Weekends:</strong> 9am – 4pm
              </p>
              <p>
                Complimentary potting bar open daily from 11am.
              </p>
            </div>
            <div className="mt-8 grid gap-3">
              <Link
                href="#workshops"
                className="inline-flex items-center justify-center rounded-full border border-emerald-600 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-200 transition hover:bg-emerald-700"
              >
                Upcoming Workshops
              </Link>
              <a
                href="tel:+15035551234"
                className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:border-emerald-400 hover:text-emerald-900"
              >
                Call the Shop
              </a>
            </div>
            <div className="pointer-events-none absolute -right-8 bottom-4 h-32 w-32 rounded-full bg-emerald-200/60 blur-3xl" />
          </div>
        </section>

        <section id="collection" className="space-y-10">
          <SectionHeading
            eyebrow="Collection"
            title="Handpicked favorites ready for your light and lifestyle"
            description="Every plant is acclimated in-shop, potted in breathable soil blends, and paired with care instructions tailored to your space."
          />
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </section>

        <section
          id="workshops"
          className="grid gap-16 rounded-[44px] border border-emerald-100 bg-white/80 p-10 shadow-lg shadow-emerald-100 lg:grid-cols-[1.1fr,0.9fr]"
        >
          <div>
            <SectionHeading
              eyebrow="Workshops &amp; Events"
              title="Grow confidence with immersive, tactile learning"
              description="Small group sessions that demystify plant parenthood. Reserve a seat online and leave with a newly potted friend."
            />
            <dl className="mt-10 space-y-6 text-sm text-emerald-800">
              <div className="rounded-3xl bg-emerald-50/80 p-6">
                <dt className="font-semibold text-emerald-900">
                  Propagation Lab · Thursdays 6pm
                </dt>
                <dd className="mt-2 leading-6">
                  Experiment with water propagation, soil mixes, and take home a starter kit tailored to your favorite species.
                </dd>
              </div>
              <div className="rounded-3xl bg-emerald-50/80 p-6">
                <dt className="font-semibold text-emerald-900">
                  Living Decor Styling · Saturdays 10am
                </dt>
                <dd className="mt-2 leading-6">
                  Learn the principles of layering heights, textures, and planters to design a cohesive, thriving vignette.
                </dd>
              </div>
              <div className="rounded-3xl bg-emerald-50/80 p-6">
                <dt className="font-semibold text-emerald-900">
                  Plant Care Fundamentals · Sundays 11am
                </dt>
                <dd className="mt-2 leading-6">
                  Perfect for beginners—understand light, watering rhythms, and seasonal routines with one-on-one guidance.
                </dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col justify-between gap-10">
            <div className="rounded-[36px] border border-emerald-100 bg-gradient-to-br from-emerald-100 to-lime-100 p-8 text-emerald-950 shadow-inner">
              <h3 className="text-xl font-semibold">Private Gatherings</h3>
              <p className="mt-3 text-sm leading-6 text-emerald-800">
                Host botanical birthdays, corporate team refreshes, and community meetups surrounded by greenery.
              </p>
              <p className="mt-6 text-sm font-medium uppercase tracking-wide text-emerald-700">
                Includes
              </p>
              <ul className="mt-3 space-y-2 text-sm text-emerald-800">
                <li>• Custom workshop curriculum</li>
                <li>• Refreshments from local partners</li>
                <li>• 10% off shopwide for attendees</li>
              </ul>
              <Link
                href="mailto:hello@fernandfrond.com?subject=Private%20Workshop%20Inquiry"
                className="mt-6 inline-flex items-center justify-center rounded-full border border-emerald-700 bg-white/70 px-6 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-white"
              >
                Request Availability
              </Link>
            </div>
            <div className="rounded-[36px] border border-emerald-100 bg-white/70 p-8 shadow-sm shadow-emerald-100">
              <h3 className="text-xl font-semibold text-emerald-950">
                Care Bar Highlights
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-emerald-800">
                <li>• Complimentary soil refresh with any plant purchase</li>
                <li>• 15-minute repotting consultations every afternoon</li>
                <li>• Shelf-by-shelf styling recommendations for your home</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="grid gap-12 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Care Tips"
              title="Practical guidance from horticulturists on staff"
              description="Our team nurtures each plant from greenhouse to your doorstep. These are the rhythms we rely on daily."
            />
            <ul className="space-y-4">
              {tips.map((tip, index) => (
                <li
                  key={tip.title}
                  className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-white/80 px-6 py-5 shadow-sm shadow-emerald-100 transition hover:-translate-y-1"
                >
                  <div className="absolute -left-12 top-0 h-full w-32 bg-gradient-to-r from-emerald-200/50 via-white/0 to-transparent transition group-hover:translate-x-4" />
                  <div className="flex items-start gap-4">
                    <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-900">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-emerald-950">
                        {tip.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-emerald-800">
                        {tip.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-[40px] border border-emerald-100 bg-gradient-to-b from-emerald-200/60 via-white to-emerald-100 p-8 shadow-lg shadow-emerald-100">
            <div className="flex flex-col gap-6">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-700">
                Concierge Care
              </p>
              <h3 className="text-2xl font-semibold text-emerald-950">
                Quarterly maintenance memberships
              </h3>
              <p className="text-sm leading-6 text-emerald-800">
                Schedule seasonal visits from our Mobile Green Team. We prune, fertilize, dust foliage, and adjust placement using light meters so every plant thrives year-round.
              </p>
              <div className="rounded-3xl bg-white/70 p-6 text-sm text-emerald-800">
                <p>
                  Includes detailed health reports, replacement guarantees on covered plants, and styling tweaks to match evolving interiors.
                </p>
              </div>
              <Link
                href="https://cal.com/fernandfrond/consult"
                className="inline-flex w-full items-center justify-center rounded-full border border-emerald-600 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Book a Light Audit
              </Link>
            </div>
            <div className="pointer-events-none absolute -bottom-10 right-0 h-40 w-40 rounded-full bg-emerald-400/30 blur-3xl" />
          </div>
        </section>

        <section className="space-y-10">
          <SectionHeading
            eyebrow="Stories"
            title="Neighbors who have grown with us"
            description="We lean into relationships, not transactions. Here is what our community shares after welcoming new greenery home."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="flex h-full flex-col justify-between rounded-3xl border border-emerald-100 bg-white/80 p-6 text-emerald-900 shadow-sm shadow-emerald-100"
              >
                <p className="text-sm leading-6 text-emerald-800">
                  “{testimonial.quote}”
                </p>
                <footer className="mt-6 text-sm font-semibold text-emerald-900">
                  {testimonial.name}
                  <span className="block text-xs font-normal uppercase tracking-wide text-emerald-600">
                    {testimonial.role}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-[44px] border border-emerald-100 bg-white/90 p-10 shadow-lg shadow-emerald-100 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Stay in the loop"
              title="Fresh arrivals, seasonal care reminders, and member-only events"
              description="Join the Fern &amp; Frond Field Notes—a gentle, twice-monthly email written by our plant stylists."
            />
            <form className="mt-8 flex flex-col gap-4 sm:flex-row">
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@email.com"
                className="w-full rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm text-emerald-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200/80"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full border border-emerald-600 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-xs text-emerald-600">
              We respect your inbox—unsubscribe anytime with a single click.
            </p>
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/80 p-6 text-sm leading-6 text-emerald-800">
              <h3 className="text-base font-semibold text-emerald-950">
                Visit &amp; connect
              </h3>
              <p className="mt-3">
                DM us your space on Instagram{" "}
                <a
                  href="https://instagram.com/fernandfrond"
                  className="font-semibold text-emerald-800 underline decoration-emerald-400 decoration-2 underline-offset-4 transition hover:text-emerald-950"
                >
                  @fernandfrond
                </a>{" "}
                and we will curate a mini plant plan just for you.
              </p>
            </div>
            <div className="rounded-3xl border border-emerald-100 bg-white/80 p-6">
              <h3 className="text-base font-semibold text-emerald-950">
                Ready to design with us?
              </h3>
              <p className="mt-3 text-sm leading-6 text-emerald-800">
                Email{" "}
                <a
                  className="font-semibold text-emerald-800"
                  href="mailto:hello@fernandfrond.com"
                >
                  hello@fernandfrond.com
                </a>{" "}
                with photos or floor plans. We will respond within two business
                days with a tailored proposal.
              </p>
              <p className="mt-3 text-xs text-emerald-600">
                Delivery available across the Portland metro area.
              </p>
            </div>
          </div>
        </section>
      </div>
      <footer className="border-t border-emerald-200 bg-white/90">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-emerald-800 sm:flex-row sm:items-center sm:justify-between sm:px-12 lg:px-16">
          <div>
            <span className="text-base font-semibold text-emerald-950">
              Fern &amp; Frond Plant Nursery
            </span>
            <p className="mt-1 text-xs text-emerald-600">
              Cultivating restorative spaces since 2012.
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em]">
            <Link href="#collection" className="transition hover:text-emerald-950">
              Collection
            </Link>
            <Link href="#workshops" className="transition hover:text-emerald-950">
              Workshops
            </Link>
            <a
              href="https://cal.com/fernandfrond/consult"
              className="transition hover:text-emerald-950"
            >
              Book Consult
            </a>
            <a
              href="mailto:hello@fernandfrond.com"
              className="transition hover:text-emerald-950"
            >
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
        {title}
      </h2>
      <p className="text-sm leading-7 text-emerald-800 sm:text-base">
        {description}
      </p>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[52px] border border-emerald-100 bg-white/90 px-8 py-12 shadow-xl shadow-emerald-100 sm:px-12 lg:px-16">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
        <div className="relative z-10 flex-1 space-y-6">
          <p className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700">
            Fern &amp; Frond
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl lg:text-6xl">
            Immerse your home in restorative greenery
          </h1>
          <p className="text-base leading-7 text-emerald-800 sm:text-lg">
            Curated indoor plants, styling services, and hands-on workshops that
            nurture every plant parent—no matter your experience level.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#collection"
              className="inline-flex items-center justify-center rounded-full border border-emerald-600 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Explore Collection
            </Link>
            <Link
              href="https://cal.com/fernandfrond/consult"
              className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-6 py-3 text-sm font-semibold text-emerald-800 transition hover:border-emerald-400 hover:text-emerald-950"
            >
              Book Styling Consult
            </Link>
          </div>
          <dl className="grid gap-6 text-sm text-emerald-900 sm:grid-cols-3">
            <div>
              <dt className="font-semibold">4,800+</dt>
              <dd className="text-xs uppercase tracking-[0.2em] text-emerald-600">
                Plants matched to homes
              </dd>
            </div>
            <div>
              <dt className="font-semibold">12 yrs</dt>
              <dd className="text-xs uppercase tracking-[0.2em] text-emerald-600">
                Local expertise
              </dd>
            </div>
            <div>
              <dt className="font-semibold">98%</dt>
              <dd className="text-xs uppercase tracking-[0.2em] text-emerald-600">
                Repeat workshop guests
              </dd>
            </div>
          </dl>
        </div>
        <div className="relative flex w-full justify-center lg:w-[420px]">
          <div className="relative h-[420px] w-[320px] overflow-hidden rounded-[40px] border border-emerald-100 bg-gradient-to-b from-emerald-100/50 via-white to-emerald-200/60 shadow-lg shadow-emerald-100">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_65%)]" />
            <div className="relative flex h-full flex-col justify-between p-8">
              <div className="space-y-3 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700">
                  Featured Plant
                </p>
                <h2 className="text-2xl font-semibold text-emerald-950">
                  Monstera Deliciosa
                </h2>
                <p className="text-sm text-emerald-800">
                  Lush fenestrated foliage that thrives in bright, filtered
                  light.
                </p>
              </div>
              <div className="flex justify-center">
                <Image
                  src="/images/monstera.svg"
                  alt="Monstera illustration"
                  width={200}
                  height={200}
                  priority
                />
              </div>
              <div className="rounded-3xl bg-white/80 p-4 text-xs text-emerald-800">
                <div className="flex items-center justify-between">
                  <span>Light</span>
                  <span className="font-semibold text-emerald-900">Bright, indirect</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span>Water</span>
                  <span className="font-semibold text-emerald-900">Weekly</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-10 bottom-12 h-32 w-32 rounded-full bg-lime-200/70 blur-3xl" />
          <div className="absolute -left-8 top-6 h-24 w-24 rounded-full bg-emerald-300/50 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

function PlantCard({ plant }: { plant: (typeof plants)[number] }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[36px] border border-emerald-100 bg-white/80 p-6 shadow-sm shadow-emerald-100 transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-500">
            {plant.category}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-emerald-950">
            {plant.name}
          </h3>
        </div>
        {plant.bestSeller && (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Favorite
          </span>
        )}
      </div>
      <p className="mt-4 text-sm leading-6 text-emerald-800">{plant.description}</p>
      <div className="mt-6 flex items-center gap-4 rounded-3xl bg-emerald-50/90 p-4 text-xs text-emerald-800">
        <span className="font-semibold text-emerald-900">Light:</span>
        <span>{plant.light}</span>
        <span className="font-semibold text-emerald-900">Water:</span>
        <span>{plant.water}</span>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="text-lg font-semibold text-emerald-900">{plant.price}</div>
        <Link
          href="https://shop.fernandfrond.com"
          className="inline-flex items-center justify-center rounded-full border border-emerald-600 bg-emerald-600 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-emerald-700"
        >
          Reserve
        </Link>
      </div>
      <div className="mt-6 flex justify-center">
        <Image
          src={plant.image}
          alt={`${plant.name} illustration`}
          width={160}
          height={160}
        />
      </div>
    </article>
  );
}

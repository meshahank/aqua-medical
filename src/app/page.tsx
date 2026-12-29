import type { Metadata } from "next";
import Link from "next/link";
import {
  experiences,
  house,
  quote,
  stats,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Lakeside Retreat, Est. 1926",
  description:
    "Twelve rooms above still water — wood-fired dining in the glasshouse, a spa built into the hillside, and a house that has kept its quiet since 1926.",
};

export default function Home() {
  return (
    <>
      {/* ———— Hero ———— */}
      <section className="hero">
        <img
          src="/images/experience1.jpg"
          alt="A still alpine lake at the foot of the peaks, a single rowboat on the water"
        />
        <div className="hero-copy container">
          <p className="kicker">
            Lakeside retreat · Northern Basin · {house.established}
          </p>
          <h1>The water keeps the time.</h1>
          <p className="lede">
            A house from 1926 on the quiet end of a mountain lake — twelve
            rooms, wood-fired dining, and a spa that looks into forest. The
            calendar is small by design; the stillness is the point.
          </p>
          <div className="hero-actions">
            <Link href="/rooms" className="btn-ink">
              See the rooms
            </Link>
            <Link href="/contact" className="btn-ghost">
              Inquire about a stay
            </Link>
          </div>
        </div>
      </section>

      {/* ———— Welcome ———— */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <p className="kicker">The house</p>
              <h2 style={{ margin: "0.7rem 0 0" }}>
                Built for one family&rsquo;s summers. Restored for many
                guests&rsquo; stillness.
              </h2>
              <p className="lede">
                Stillwater House began in 1926 as a private lakeside
                residence, kept by a family who spent their summers on the
                water. In 2019 it was restored with a brief that reads like a
                rule set: keep the quiet, keep the wood — and share it with a
                small number of guests at a time.
              </p>
              <p
                className="lede"
                style={{ marginTop: "1.2rem", fontSize: "0.98rem" }}
              >
                Everything the house offers — the birch firewood, the washed
                linen, the morning menu — is sourced from within thirty miles,
                wherever the seasons allow.
              </p>
              <div style={{ marginTop: "1.8rem" }}>
                <Link href="/about" className="btn-under">
                  Read the story
                </Link>
              </div>
            </div>
            <figure>
              <img
                src="/images/hero-lake.jpg"
                alt="The still mountain lake at first light — wooden water cabins and rowing boats, the valley under mist"
              />
              <figcaption className="fig-cap">
                The water cabins at the lake&rsquo;s edge, before the valley
                has lost its mist
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ———— Index ———— */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <p className="kicker">The house, in three rooms</p>
          <h2 style={{ margin: "0.7rem 0 0" }}>Dining, spa, sleep</h2>
          <div className="index-grid">
            {experiences.map((exp) => (
              <Link key={exp.no} href={exp.href} className="index-card">
                <figure>
                  <img src={exp.img} alt={exp.alt} loading="lazy" />
                </figure>
                <div className="card-body">
                  <span className="card-no">{exp.no}</span>
                  <h3>{exp.title}</h3>
                  <p>{exp.text}</p>
                  <span className="card-more">{exp.more}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ———— Quote band ———— */}
      <section className="quote-band">
        <div className="container">
          <blockquote>&ldquo;{quote.text}&rdquo;</blockquote>
          <cite>{quote.source}</cite>
        </div>
      </section>

      {/* ———— Numbers ———— */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <p className="kicker">In numbers</p>
              <h2 style={{ margin: "0.7rem 0 0" }}>
                Small, and kept small on purpose
              </h2>
              <p className="lede">
                Twelve rooms means the house never fills past a certain hush.
                The calendar is released in short windows, the kitchen writes
                the menu the same morning, and the spa book is worked by hand.
              </p>
            </div>
            <div className="stats stats-2x2">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ———— CTA ———— */}
      <section className="cta-band">
        <div className="container">
          <p className="kicker">Inquiries</p>
          <h2>The house is small — the calendar fills early</h2>
          <p>
            For room bookings, private dining, or a spa day, write to the
            front desk. This is a demonstration site: nothing is booked or
            sent from these pages.
          </p>
          <Link href="/contact" className="btn-ghost">
            Write to the front desk
          </Link>
        </div>
      </section>
    </>
  );
}

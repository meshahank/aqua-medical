import type { Metadata } from "next";
import Link from "next/link";
import { quote, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Built in 1926 for one family's summers on the water, restored in 2019 to keep its quiet — the story of Stillwater House.",
};

export default function About() {
  return (
    <>
      <div className="container">
        <div className="page-head">
          <p className="kicker">Our story</p>
          <h1>A house that kept its quiet</h1>
          <p className="lede">
            Stillwater House began as a private lakeside residence, built in
            1926 for a family who spent their summers on the water.
          </p>
        </div>
      </div>

      <section className="band">
        <img
          src="/images/hero-lobby.jpg"
          alt="The lodge at dusk — its open deck rooms lit, sunbeds lined up on the wooden deck by the pool"
        />
        <div className="band-copy container">
          <p className="kicker">The house at dusk</p>
          <p className="band-caption">
            The long room of the lodge, the deck, and the water beyond it —
            most evenings the house is lit before the sky is.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2 style={{ margin: "0 0 0" }}>The 2019 restoration</h2>
              <p className="lede">
                When the property was restored in 2019, the brief was simple:
                keep the quiet, keep the wood, and share it with a small
                number of guests at a time. The pitch-pine beams stayed, the
                fire stayed, and the rule that the whole house source from
                within thirty miles — wherever the seasons allow — became
                standing practice rather than a promise.
              </p>
            </div>
            <div>
              <h2 style={{ margin: "0 0 0" }}>What the house holds now</h2>
              <p className="lede">
                Today the house holds twelve rooms and suites, a glasshouse
                dining room, and the spa built into the hillside below. The
                birch firewood, the washed linen, and the morning menu all
                come from the same thirty-mile ring.
              </p>
              <div style={{ marginTop: "1.8rem" }}>
                <Link href="/rooms" className="btn-under">
                  See the rooms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="container">
          <blockquote>&ldquo;{quote.text}&rdquo;</blockquote>
          <cite>{quote.source}</cite>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Wood-Fired Dining",
  description:
    "A six-course set menu written each morning, cooked over birch and applewood, served in the glasshouse dining room — or on the lake terrace on warm evenings.",
};

export default function Dining() {
  return (
    <>
      <div className="container">
        <div className="page-head">
          <p className="kicker">Wood-fired dining</p>
          <h1>The Glasshouse Table</h1>
          <p className="lede">
            The kitchen cooks over birch and applewood, sourcing from the
            farms and waters within thirty miles of the house. Dinner is
            served nightly in the glasshouse dining room; on warm evenings the
            table moves out to the lake terrace.
          </p>
        </div>
      </div>

      <section className="band">
        <img
          src="/images/dining.jpg"
          alt="A candlelit table at dinner — plated courses, wine, and bread from the embers"
        />
        <div className="band-copy container">
          <p className="kicker">The glasshouse, at service</p>
          <p className="band-caption">
            Candles, the day&rsquo;s catch, and bread pulled from the birch
            embers — the table as it sits most nights.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="panel">
            <h3>A menu written each morning</h3>
            <p
              style={{
                marginTop: "1rem",
                fontSize: "0.98rem",
                color: "var(--muted)",
                lineHeight: 1.8,
                maxWidth: "44rem",
              }}
            >
              There is no fixed menu at the glasshouse — by design. The six
              courses are built the same morning, around the day&rsquo;s
              catch, what the garden gave up, and whatever the birch fire
              wants to finish. Most tables share a single set menu; the
              full list is written on the card at the table, and changes
              with the seasons.
            </p>
            <p
              style={{
                marginTop: "1rem",
                fontSize: "0.98rem",
                color: "var(--muted)",
                lineHeight: 1.8,
                maxWidth: "44rem",
              }}
            >
              Dietary needs are welcome with notice at the time of booking —
              the kitchen plans the fire around them.
            </p>
            <p className="demo-note">
              Demonstration site: menus and service are described, not
              bookable here — dietary notes and private dinners go through
              the front desk.
            </p>
          </div>

      <section className="band">
        <img
          src="/images/room1.jpg"
          alt="Sunbeds and umbrellas on the deck above the water"
        />
        <div className="band-copy container">
          <p className="kicker">Warm evenings</p>
          <p className="band-caption">
            When the weather turns, the table moves to the terrace beside the
            pool — the same fire, the same menu, better light.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container" style={{ textAlign: "center" }}>
          <Link href="/contact" className="btn-ink">
            Book the glasshouse table
          </Link>
        </div>
      </section>
        </div>
      </section>
    </>
  );
}

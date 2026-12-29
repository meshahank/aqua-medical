import type { Metadata } from "next";
import Link from "next/link";
import { treatments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Wellness & Spa",
  description:
    "The spa is built into the hillside below the house — a cedar sauna, a small mineral pool, and three treatment rooms that look into forest. Spa use is included with your stay.",
};

export default function Spa() {
  return (
    <>
      <div className="container">
        <div className="page-head">
          <p className="kicker">Wellness &amp; spa</p>
          <h1>Below the house</h1>
          <p className="lede">
            The spa is built into the hillside below the house — a cedar
            sauna, a small mineral pool, and three treatment rooms that look
            into nothing but forest. Full use of the spa is included with your
            stay; the treatments below are the ones guests book ahead.
          </p>
        </div>
      </div>

      <section className="band">
        <img
          src="/images/dining2.jpg"
          alt="Oil being poured over a guest's back during a treatment"
        />
        <div className="band-copy container">
          <p className="kicker">Treatment room, mid-ritual</p>
          <p className="band-caption">
            Warm oil, warm stone, and the forest on the other side of the
            glass.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="kicker">The treatments</p>
          <h2 style={{ margin: "0.7rem 0 0" }}>Booked with the front desk</h2>

          <div className="treat-list">
            {treatments.map((t) => (
              <div className="treat-row" key={t.no}>
                <span className="treat-no">{t.no}</span>
                <div>
                  <h3>{t.name}</h3>
                  <p className="treat-desc">{t.description}</p>
                </div>
                <div className="treat-price">
                  <div className="price">{t.price}</div>
                  <div className="dur">{t.duration}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="panel" style={{ maxWidth: "46rem", marginTop: "3rem" }}>
            <h3>Good to know</h3>
            <ul className="good-to-know">
              <li>
                Sauna and pool are included with every stay — no booking
                needed, just bring the towel from your room.
              </li>
              <li>
                The mineral pool is unheated; a cold plunge is how most
                treatments end.
              </li>
              <li>
                Treatment rooms are small on purpose: three, and no more.
              </li>
              <li>
                Morning movement is guided yoga on the deck at sunrise — then
                the cedar sauna, then tea.
              </li>
            </ul>
            <p className="demo-note">
              Demonstration site: prices are shown for illustration and
              nothing is bookable here — treatment reservations go through
              the front desk.
            </p>
          </div>

          <div style={{ textAlign: "center", margin: "3rem 0 1rem" }}>
            <Link href="/contact" className="btn-ink">
              Reserve a treatment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

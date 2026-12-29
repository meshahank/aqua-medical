import type { Metadata } from "next";
import Link from "next/link";
import { roomNotes, rooms } from "@/lib/content";

export const metadata: Metadata = {
  title: "Suites & Rooms",
  description:
    "Twelve rooms and suites at Stillwater House, each oriented to the water or the mountains — warm timber, washed linen, deep tubs. Rates include breakfast over the fire and full use of the spa.",
};

export default function RoomsPage() {
  return (
    <>
      <div className="container">
        <div className="page-head">
          <p className="kicker">Where you sleep</p>
          <h1>Suites &amp; Rooms</h1>
          <p className="lede">
            Twelve rooms and suites, each oriented to the water or the
            mountains — furnished in warm timber and washed linen. Rates
            include breakfast over the fire and full use of the spa. Below,
            four of the twelve, as they are this season.
          </p>
        </div>
      </div>

      {/* Band: the house at night */}
      <section className="band">
        <img
          src="/images/suite.jpg"
          alt="The pool at night, the house lit behind it, its reflection held on the water"
        />
        <div className="band-copy container">
          <p className="kicker">Nightfall at the house</p>
          <p className="band-caption">
            The pool keeps the house&rsquo;s reflection — most stays end on
            the deck, watching it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="room-grid">
            {rooms.map((room) => (
              <article key={room.no} className="room-card">
                <figure>
                  <img src={room.img} alt={room.alt} loading="lazy" />
                </figure>
                <div className="room-body">
                  <div className="room-name-row">
                    <h3>{room.name}</h3>
                    <span className="room-price">{room.price}</span>
                  </div>
                  <p className="room-meta">
                    {room.no} · {room.size}
                  </p>
                  <p className="room-text">{room.features}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="panel" style={{ maxWidth: "46rem", margin: "3rem auto 0" }}>
            <h3>Good to know</h3>
            <ul className="good-to-know">
              {roomNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <p className="demo-note">
              Demonstration site: rates are shown for illustration and nothing
              is bookable from this page — write to the front desk for real
              dates.
            </p>
          </div>

          <div style={{ textAlign: "center", margin: "3rem 0 1rem" }}>
            <Link href="/contact" className="btn-ink">
              Inquire about a stay
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

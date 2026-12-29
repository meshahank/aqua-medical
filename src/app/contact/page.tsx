import type { Metadata } from "next";
import { house } from "@/lib/content";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Inquiries & Reservations",
  description:
    "For room bookings, private dining, spa days, or anything else the house can help with — write to the front desk. The house is small and the calendar fills early.",
};

export default function Contact() {
  return (
    <>
      <div className="container">
        <div className="page-head">
          <p className="kicker">Inquiries &amp; reservations</p>
          <h1>Write to the front desk</h1>
          <p className="lede">
            For room bookings, private dining events, spa reservations, or
            general questions about the house — the house is small and the
            calendar fills early, so notes answered early are the ones that
            hold dates.
          </p>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split">
            <InquiryForm />

            <div className="details-card">
              <div className="details-block">
                <h3>The house</h3>
                <p>
                  {house.address[0]}
                  <br />
                  {house.address[1]}
                  <br />
                  {house.address[2]}
                </p>
              </div>
              <div className="details-block">
                <h3>Front desk</h3>
                <p>
                  <a href={house.phoneHref}>{house.phone}</a>
                  <br />
                  <a href={`mailto:${house.email}`}>{house.email}</a>
                </p>
              </div>
              <div className="details-block">
                <h3>Comings &amp; goings</h3>
                <p>
                  Check-in from 15:00, check-out by 11:00 — late departures
                  on request. Two-night minimum on summer weekends.
                </p>
              </div>
              <div className="details-block">
                <h3>A note on this page</h3>
                <p>{house.demoNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

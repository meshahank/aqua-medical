import Link from "next/link";
import { house } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-wordmark">Stillwater House</p>
            <p className="footer-tag">
              A lakeside house from 1926, restored in 2019 — twelve rooms,
              wood-fired dining, and a spa built into the hillside.
            </p>
            <p className="footer-stamp">{house.demoNote}</p>
          </div>

          <div>
            <h3 className="footer-head">The house</h3>
            <ul>
              <li>
                <Link href="/rooms">Suites &amp; Rooms</Link>
              </li>
              <li>
                <Link href="/dining">Wood-Fired Dining</Link>
              </li>
              <li>
                <Link href="/spa">Wellness &amp; Spa</Link>
              </li>
              <li>
                <Link href="/about">Our Story</Link>
              </li>
              <li>
                <Link href="/contact">Inquiries</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-head">Front desk</h3>
            <ul className="footer-plain">
              <li>{house.address[0]}</li>
              <li>{house.address[1]}</li>
              <li>{house.address[2]}</li>
              <li>
                <a href={house.phoneHref}>{house.phone}</a>
              </li>
              <li>
                <a href={`mailto:${house.email}`}>{house.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Stillwater House. A design demonstration — not a booking channel.</p>
        </div>
      </div>
    </footer>
  );
}


"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { Archivo } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

const services = [
  {
    number: "01",
    title: "Engine & Diagnostics",
    description:
      "Diagnostic work and engine-related repairs to help identify vehicle issues and determine the right solutions.",
  },
  {
    number: "02",
    title: "Maintenance & Repair",
    description:
      "Routine maintenance, oil changes, and general automotive repairs to keep your vehicle running reliably.",
  },
  {
    number: "03",
    title: "Suspension & Upgrades",
    description:
      "Suspension repairs, component replacements, and vehicle upgrades tailored to your needs.",
  },
];

const socialLinks = [
  {
    name: "Instagram",
    handle: "@wen_autoworx",
    url: "https://www.instagram.com/wen_autoworx/",
    image: "/insta.jpg",
    followers: "1.9K+ FOLLOWERS",
  },
  {
    name: "TikTok",
    handle: "@wenautoworx",
    url: "https://www.tiktok.com/@wenautoworx",
    image: "/tik.jpg",
    followers: "1.6K+ FOLLOWERS",
  },
  {
    name: "Facebook",
    handle: "Wen Autoworx",
    url: "https://www.facebook.com/p/Wenautoworx-100063481872838/",
    image: "/face.jpg",
    followers: "200+ FOLLOWERS",
  },
];

const navLinks = [
  ["SERVICES", "#services"],
  ["OUR WORK", "#work"],
  ["REVIEWS", "#reviews"],
  ["ABOUT", "#about"],
  ["CONTACT", "#contact"],
];

const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Wen Autoworx, 18928 S Broadway, Gardena, CA 90248"
)}`;

const stagger = (i: number) =>
  ({ "--delay": `${i * 110}ms` }) as CSSProperties;

function sendRequest(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);

  const message = [
    "WEN AUTOWORX SERVICE REQUEST",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Vehicle: ${data.get("vehicle")}`,
    `Service: ${data.get("service")}`,
    "",
    "Description:",
    `${data.get("details")}`,
  ].join("\r\n");

  const subject = encodeURIComponent(
    `Service Request - ${data.get("vehicle")}`
  );

  window.location.href =
    `mailto:wenautoworx@yahoo.com,jadenfromroblox@gmail.com?subject=${subject}&body=${encodeURIComponent(message)}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [playing, setPlaying] = useState(false);

  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));

    const onScroll = () => setScrolled(window.scrollY > 30);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.current?.pause();
    } else {
      setPlaying(!video.current?.paused);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggleVideo = () => {
    const v = video.current;
    if (!v) return;

    if (v.paused) {
      void v.play();
    } else {
      v.pause();
    }
  };

  const close = () => setMenuOpen(false);

  return (
    <main className={archivo.className}>
      {/* NAVIGATION */}
      <nav
        className={`navbar ${scrolled || menuOpen ? "solid" : ""}`}
        aria-label="Main"
      >
        <a href="#" className="logo" onClick={close}>
          <img src="/logo.png" alt="Wen Autoworx logo" />
          <div>
            <span className="logo-wen">WEN</span>
            <span className="logo-autoworx">AUTOWORX</span>
            <small>AUTOMOTIVE SPECIALISTS</small>
          </div>
        </a>

        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "CLOSE ✕" : "MENU ☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}

          <a
            href="tel:+13102168824"
            className="nav-call"
            onClick={close}
          >
            (310) 216-8824
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <video
          ref={video}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">
            INDEPENDENT AUTO REPAIR · GARDENA, CA
          </p>

          <h1>
            <span className="hero-gray">BUILT ON</span>
            <br />
            <span>EXPERIENCE.</span>
          </h1>

          <p className="hero-description">
            Automotive repair and maintenance backed by hands-on experience,
            straightforward communication, and a personal approach to every
            vehicle.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="primary-button">
              BOOK NOW <span>↗</span>
            </a>

            <a href="#services" className="secondary-button">
              OUR SERVICES
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>INDEPENDENT AUTOMOTIVE SERVICE</span>
          <span>GARDENA, CALIFORNIA</span>

          <button type="button" onClick={toggleVideo}>
            {playing ? "PAUSE VIDEO" : "PLAY VIDEO"}
          </button>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro section reveal">
        <div className="intro-inner">
          <div className="intro-label">
            <p className="eyebrow">01 / THE SHOP</p>
          </div>

          <div className="intro-copy">
            <h2>
              <span>WE WILL FIX IT.</span>
            </h2>

            <p>
              Wen Autoworx is a Filipino-owned independent automotive repair business
              focused on practical solutions, quality workmanship, and
              keeping customers informed throughout the process.
            </p>

            <div className="intro-details">
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section" id="services">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">02 / WHAT WE DO</p>
            <h2>
              REPAIR &amp; MAINTENANCE<span>.</span>
            </h2>
          </div>

          <p>
            From routine maintenance to engine diagnostics, explore the
            services available at Wen Autoworx.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, i) => (
            <article
              className="service-card reveal"
              style={stagger(i)}
              key={service.number}
            >
              <span className="service-number">{service.number}</span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a
                href="#contact"
                className="card-link"
                aria-label={`Request ${service.title}`}
              >
                BOOK NOW <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* SOCIAL / OUR WORK */}
      <section className="section work" id="work">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">FOLLOW THE WORK</p>
            <h2>
              INSIDE THE SHOP<span>.</span>
            </h2>
          </div>

          <p>See shop updates, vehicles, and more from Wen Autoworx.</p>
        </div>

        <div className="social-cards">
          {socialLinks.map((social, i) => {
            const key = social.name.toLowerCase();

            return (
              <a
                className="social-card reveal"
                style={stagger(i)}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                key={social.name}
                aria-label={`${social.name}: ${social.handle} (opens in a new tab)`}
              >
                <span
                  className="social-photo"
                  style={{
                    backgroundImage: `url(${social.image})`,
                  }}
                />

                <img
                  className="social-logo"
                  src={`/social/${key}.svg`}
                  alt=""
                  width={24}
                  height={24}
                />

                <div className="social-info">
                  <div>
                    <h3>{social.name}</h3>

                    <span className="social-handle">
                      {social.handle}
                    </span>

                    <span className="social-followers">
                      {social.followers}
                    </span>
                  </div>

                  <span className="social-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section reviews" id="reviews">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">CUSTOMER FEEDBACK</p>
            <h2>
              WORDS FROM
              <br />
              <span>OUR CUSTOMERS.</span>
            </h2>
          </div>

          <p>
            Built on trust, quality workmanship, and relationships that keep
            customers coming back.
          </p>
        </div>

        <div className="review-grid">
          <article className="review-card reveal" style={stagger(0)}>
            <div className="review-top">
              <span className="review-source">YELP CUSTOMER</span>
              <span className="review-stars">★★★★★</span>
            </div>

            <h3>“Quality service and reasonable pricing.”</h3>

            <p className="review-text">
              I stopped by for a quick oil change on my Toyota Sienna.
              The owner took time to inspect my car and noticed a few
              brake issues that needed attention. They performed the
              oil change using fully synthetic oil and installed a new
              oil filter. I was very impressed with the quality of
              service and reasonable pricing. I highly recommend this
              auto shop.
            </p>

            <div className="review-author">
              <div>
                <strong>U. K.</strong>
                <span>CARSON, CA</span>
              </div>
              <time>NOV 9, 2026</time>
            </div>
          </article>

          <article className="review-card reveal" style={stagger(1)}>
            <div className="review-top">
              <span className="review-source">YELP CUSTOMER</span>
              <span className="review-stars">★★★★★</span>
            </div>

            <h3>“Fast, affordable and efficient!!”</h3>

            <p className="review-text">
              Fast, affordable and efficient!! Glad I found a great
              mechanic! Thank you guys, will be back!
            </p>

            <div className="review-author">
              <div>
                <strong>Kaileen G.</strong>
                <span>GARDENA, CA</span>
              </div>
              <time>SEP 2, 2026</time>
            </div>
          </article>

          <article className="review-card reveal" style={stagger(2)}>
            <div className="review-top">
              <span className="review-source">YELP CUSTOMER</span>
              <span className="review-stars">★★★★★</span>
            </div>

            <h3>“Always respectful.”</h3>

            <p className="review-text">
              Sherwin is always respectful. He always sends you text
              explaining the problem. I don't had any problem when it
              comes to his work excellent. Highly recommended!
            </p>

            <div className="review-author">
              <div>
                <strong>Marilyn C.</strong>
                <span>CARSON, CA</span>
              </div>
              <time>DEC 6, 2025</time>
            </div>
          </article>
        </div>

        <div className="review-links reveal">
          <p>SEE WHAT CUSTOMERS ARE SAYING</p>

          <div>
            <a
              href="https://www.yelp.com/biz/wen-autoworx-carson"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              READ REVIEWS ON YELP ↗
            </a>

            <a
              href="https://www.google.com/maps/place/Wen+Autoworx/"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              READ REVIEWS ON GOOGLE ↗
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <div className="sun" aria-hidden="true" />

        <div className="about-copy reveal">
          <p className="eyebrow">WHO WE ARE</p>

          <h2>
            KNOWLEDGE YOU CAN
            <br />
            <span>COUNT ON.</span>
          </h2>

          <p>
            Wen Autoworx is a Filipino-owned automotive business built around
            hands-on experience and a personal approach to vehicle service.
            We believe in doing thoughtful work and treating every customer
            with respect.
          </p>
        </div>
      </section>

      {/* CONTACT / SERVICE REQUEST */}
      <section className="contact section" id="contact">
        <div className="contact-intro reveal">
          <p className="eyebrow">WEN AUTOWORX</p>

          <h2>LET&apos;S GET YOUR CAR RUNNING RIGHT.</h2>

          <p>
            Tell us about your vehicle and what you need. Send us a service
            request and we&apos;ll get back to you.
          </p>

          <p>Est. Response Time: 2-3 Hours</p>

          <a href="tel:+13102168824" className="big-phone">
            (310) 216-8824
          </a>

          <div className="contact-actions">
            <a href="tel:+13102168824" className="secondary-button">
              CALL THE SHOP ↗
            </a>

            <a href="sms:+13102168824" className="secondary-button">
              TEXT THE SHOP ↗
            </a>
          </div>

          <div className="contact-location">
            <p>18928 S Broadway, Gardena, CA 90248</p>

            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
            >
              GET DIRECTIONS ↗
            </a>
          </div>
        </div>

        <form
          id="service-request-form"
          className="request-form reveal"
          onSubmit={sendRequest}
        >
          <div className="form-row">
            <label>
              YOUR NAME
              <input
                type="text"
                name="name"
                placeholder="Full name"
                autoComplete="name"
                required
              />
            </label>

            <label>
              PHONE NUMBER
              <input
                type="tel"
                name="phone"
                placeholder="Your phone number"
                autoComplete="tel"
                required
              />
            </label>
          </div>

          <label>
            VEHICLE
            <input
              type="text"
              name="vehicle"
              placeholder="Year, make, and model"
              required
            />
          </label>

          <label>
            SERVICE NEEDED
            <select name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>

              {services.map((s) => (
                <option key={s.number}>{s.title}</option>
              ))}

              <option>Other / Not Sure</option>
            </select>
          </label>

          <label>
            TELL US MORE
            <textarea
              name="details"
              placeholder="Describe the issue or service you need..."
              rows={5}
              required
            />
          </label>

          <button type="submit" className="primary-button">
            SEND SERVICE REQUEST ↗
          </button>

          <p className="form-note">
            This opens a draft in your email app. Your request is not sent
            until you press send there.
          </p>
        </form>
      </section>

      
{/* FOOTER */}
<footer>
  <a href="#" className="logo">
    <img src="/logo.png" alt="Wen Autoworx logo" />

    <div>
      <span className="logo-wen">WEN</span>
      <span className="logo-autoworx">AUTOWORX</span>
    </div>
  </a>

  <div className="footer-socials">
    {socialLinks.map((social) => (
      <a
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        key={social.name}
      >
        {social.name}
      </a>
    ))}
  </div>

  <p>© 2026 WEN AUTOWORX. ALL RIGHTS RESERVED.</p>

  <div className="developer-credit">
    <span>WEBSITE DESIGNED & DEVELOPED BY</span>
    <strong>JADEN<span>.</span></strong>
    <p>
      Need a website for your business?{" "}
      <a href="mailto:jadenfromroblox@gmail.com">
        GET IN TOUCH ↗
      </a>
    </p>
  </div>
</footer>

    </main>
  );
}

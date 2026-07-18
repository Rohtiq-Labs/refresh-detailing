"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { dictionaries } from "@/data/dictionary";

const AREA_IMAGE =
  "https://images.unsplash.com/photo-1731741117701-3f4d978c8e91?w=900&q=80&auto=format&fit=crop";
const BOOKING_IMAGE =
  "https://images.unsplash.com/photo-1714434087918-4b9abedef3c6?w=1800&q=80&auto=format&fit=crop";
const SECTION_IDS = ["services", "showcase", "area", "contact"] as const;
const HERO_SLIDE_INTERVAL_MS = 900;

const HomePage = (): React.ReactElement => {
  const copy = dictionaries.en;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [timelineIndex, setTimelineIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);

  const navigation = [
    { href: "#services", label: copy.navigation.services, id: "services" },
    { href: "#showcase", label: copy.navigation.showcase, id: "showcase" },
    { href: "#area", label: copy.navigation.process, id: "area" },
    { href: "#contact", label: copy.navigation.contact, id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = (): void => setIsScrolled(window.scrollY > 40);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 },
    );

    document
      .querySelectorAll(".reveal")
      .forEach((element) => revealObserver.observe(element));
    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        sectionObserver.observe(section);
      }
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const timelineTimer = window.setInterval(() => {
      setTimelineIndex((current) => (current + 1) % copy.area.steps.length);
    }, 2200);
    const testimonialTimer = window.setInterval(() => {
      setTestimonialIndex(
        (current) => (current + 1) % copy.testimonials.items.length,
      );
    }, 7000);
    const heroTimer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % copy.hero.images.length);
    }, HERO_SLIDE_INTERVAL_MS);

    return () => {
      window.clearInterval(timelineTimer);
      window.clearInterval(testimonialTimer);
      window.clearInterval(heroTimer);
    };
  }, [
    copy.area.steps.length,
    copy.hero.images.length,
    copy.testimonials.items.length,
  ]);

  const changeTestimonial = (direction: number): void => {
    setTestimonialIndex((current) => {
      const total = copy.testimonials.items.length;
      return (current + direction + total) % total;
    });
  };

  const closeMenu = (): void => setIsMenuOpen(false);

  return (
    <>
      <header
        id="siteHeader"
        className={`${isScrolled ? "scrolled" : ""} ${isMenuOpen ? "menu-open" : ""}`}
      >
        <a href="#top" className="logo" onClick={closeMenu}>
          {copy.brand}
        </a>
        <div className="nav-links">
          <nav aria-label={copy.navigation.menu}>
            <ul>
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={activeSection === item.id ? "active" : ""}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={copy.contact.values.phoneHref} className="btn nav-book">
            <span>{copy.navigation.book}</span>
          </a>
        </div>
        <button
          className="menu-btn"
          type="button"
          aria-label={
            isMenuOpen ? copy.navigation.closeMenu : copy.navigation.menu
          }
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main id="top">
        <section
          className="hero"
          id="hero"
          aria-label={copy.hero.ariaLabel}
        >
          <div className="hero-slideshow">
            {copy.hero.images.map((image, index) => (
              <div
                className={`hero-slide ${heroIndex === index ? "is-active" : ""}`}
                key={image.src}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="services" id="services">
          <div className="services-inner">
            <div className="services-head reveal">
              <span className="eyebrow">{copy.services.eyebrow}</span>
              <h2>{copy.services.title}</h2>
              <p>{copy.services.description}</p>
            </div>

            <div className="services-index">
              {copy.services.items.map((service) => (
                <article className="service-item reveal" key={service.number}>
                  <span className="service-num" aria-hidden="true">
                    {service.number}
                  </span>
                  <div className="service-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <a href="#contact" className="service-link">
                    <span>
                      {copy.services.explorePrefix} {service.title}
                    </span>
                    <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="showcase" id="showcase">
          <div className="showcase-head reveal">
            <span className="eyebrow">{copy.showcase.eyebrow}</span>
            <h2>{copy.showcase.title}</h2>
          </div>
          <div className="masonry reveal">
            {copy.showcase.images.map((image, index) => (
              <figure key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={700}
                  height={index % 2 === 0 ? 860 : 620}
                  sizes="(max-width: 700px) 50vw, 25vw"
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="testimonials" aria-live="polite">
          <div className="big-quote" aria-hidden="true">
            &quot;
          </div>
          <div className="testi-wrap">
            {copy.testimonials.items.map((testimonial, index) => (
              <figure
                className={`testi-slide ${testimonialIndex === index ? "active" : ""}`}
                key={testimonial.name}
              >
                <blockquote>
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption>
                  <div className="testi-name">{testimonial.name}</div>
                  <div className="testi-loc">{testimonial.location}</div>
                </figcaption>
              </figure>
            ))}
            <div className="testi-nav">
              <button
                type="button"
                aria-label={copy.testimonials.previous}
                onClick={() => changeTestimonial(-1)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label={copy.testimonials.next}
                onClick={() => changeTestimonial(1)}
              >
                →
              </button>
            </div>
          </div>
        </section>

        <section className="area" id="area">
          <div className="area-grid">
            <div className="area-media reveal">
              <Image
                src={AREA_IMAGE}
                alt={copy.area.imageAlt}
                fill
                sizes="(max-width: 800px) 100vw, 42vw"
              />
            </div>
            <div className="area-copy reveal reveal-delay-1">
              <h2>
                {copy.area.titleStart} <em>{copy.area.titleAccent}</em>
              </h2>
              <div className="area-list">
                {copy.area.tags.map((tag, index) => (
                  <span className={`tag ${index < 2 ? "city" : ""}`} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="timeline">
                {copy.area.steps.map((step, index) => (
                  <div
                    className={`stop ${timelineIndex === index ? "active" : ""}`}
                    key={step}
                  >
                    <div className="dot" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <h2>
                {copy.contact.titleStart}{" "}
                <em>{copy.contact.titleAccent}</em>
              </h2>
            </div>
            <div className="contact-list reveal reveal-delay-1">
              <dl>
                <div className="row">
                  <dt>{copy.contact.labels.phone}</dt>
                  <dd>
                    <a href={copy.contact.values.phoneHref}>
                      {copy.contact.values.phone}
                    </a>
                  </dd>
                </div>
                <div className="row">
                  <dt>{copy.contact.labels.email}</dt>
                  <dd>
                    <a href={`mailto:${copy.contact.values.email}`}>
                      {copy.contact.values.email}
                    </a>
                  </dd>
                </div>
                <div className="row">
                  <dt>{copy.contact.labels.hours}</dt>
                  <dd>{copy.contact.values.hours}</dd>
                </div>
                <div className="row">
                  <dt>{copy.contact.labels.area}</dt>
                  <dd>{copy.contact.values.area}</dd>
                </div>
                <div className="row">
                  <dt>{copy.contact.labels.booking}</dt>
                  <dd>{copy.contact.values.booking}</dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="map-wrap reveal">
            <svg
              viewBox="0 0 1000 380"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0,180 Q250,120 500,180 T1000,170"
                stroke="rgba(84,148,251,.28)"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M0,240 Q250,300 500,240 T1000,250"
                stroke="rgba(84,148,251,.15)"
                strokeWidth="1"
                fill="none"
              />
            </svg>
            <div className="map-pin liverpool">
              <div className="dot" />
              {copy.contact.mapLocations[0]}
            </div>
            <div className="map-pin sydney">
              <div className="dot" />
              {copy.contact.mapLocations[1]}
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="booking-bg">
            <Image
              src={BOOKING_IMAGE}
              alt={copy.booking.imageAlt}
              fill
              sizes="100vw"
            />
          </div>
          <div className="booking-content reveal">
            <h2>
              {copy.booking.titleStart}{" "}
              <em>{copy.booking.titleAccent}</em>
              <br />
              {copy.booking.titleEnd}
            </h2>
            <a href={copy.contact.values.phoneHref} className="btn">
              <span>{copy.navigation.book}</span>
            </a>
            <div className="booking-foot">{copy.booking.foot}</div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-watermark" aria-hidden="true">
          {copy.brandMark}
        </div>
        <div className="footer-top">
          <a href="#top" className="logo">
            {copy.brand}
          </a>
          <div className="footer-nav">
            {navigation.map((item) => (
              <a href={item.href} key={item.id}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-mid">
          <div className="col">
            <span>{copy.footer.contact}</span>
            <a href={`mailto:${copy.contact.values.email}`}>
              {copy.contact.values.email}
            </a>
            <br />
            <a href={copy.contact.values.phoneHref}>{copy.contact.values.phone}</a>
          </div>
          <div className="col">
            <span>{copy.footer.serviceArea}</span>
            <p>{copy.footer.serviceAreaValue}</p>
          </div>
          <div className="footer-social">
            <a href="#" aria-label={copy.footer.socialLabels.instagram}>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  ry="5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label={copy.footer.socialLabels.facebook}>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fill="currentColor"
                  d="M14.5 9.5H16V7h-1.6c-1.9 0-3.15 1.1-3.15 3.1V12H9.5v2.5h1.75V21h2.7v-6.5H16.2L16.6 12h-2.35v-1.55c0-.55.2-.95.7-.95Z"
                />
              </svg>
            </a>
            <a href="#" aria-label={copy.footer.socialLabels.tiktok}>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fill="currentColor"
                  d="M14.8 4c.35 1.95 1.55 3.35 3.45 3.7v2.35c-1.2-.05-2.3-.4-3.25-1.05v5.3c0 3.2-2.15 5.45-5.35 5.45S4.3 17.5 4.3 14.3c0-3.05 2.15-5.3 5.15-5.45v2.45c-1.45.15-2.45 1.2-2.45 2.95 0 1.85 1.15 3.05 2.95 3.05s2.9-1.2 2.9-3.15V4h1.95Z"
                />
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{copy.footer.copyright}</span>
          <span>{copy.footer.tagline}</span>
        </div>
      </footer>
    </>
  );
};

export default HomePage;

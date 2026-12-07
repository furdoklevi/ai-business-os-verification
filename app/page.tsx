import { BookingLink } from './components/BookingLink';
import { StickyBar } from './components/StickyBar';
import { MapConsent } from './components/MapConsent';
import { Gallery } from './components/Gallery';
import { site, PRIMARY_LABEL } from './site-config';

export default function Home() {
  const hasServices = site.services.length > 0;
  const hasGallery = site.gallery.length > 0;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    name: site.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.street,
      addressLocality: site.city,
      addressCountry: 'HU',
    },
    ...(site.phone ? { telephone: site.phone } : {}),
  };

  return (
    <>
      <a className="skip-link" href="#tartalom">
        Ugrás a tartalomra
      </a>

      <header className="site-header">
        <div className="wrap header-inner">
          <span className="wordmark">{site.name}</span>
          <nav className="nav" aria-label="Fő navigáció">
            {hasServices ? <a href="#szolgaltatasok">Szolgáltatások</a> : null}
            <a href="#fodraszaink">Borbélyaink</a>
            {hasGallery ? <a href="#munkaink">Munkáink</a> : null}
            <a href="#latogatas">Látogass el</a>
          </nav>
          <div className="header-cta">
            <BookingLink label={PRIMARY_LABEL} href={site.bookingUrl} />
          </div>
        </div>
      </header>

      <main id="tartalom">
        <section className="hero" id="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy fade-in">
              <h1>{site.name}</h1>
              <p className="lead">
                Prémium barbershop Szegeden: hajvágás, szakállápolás és klasszikus borotválás.
              </p>
              <div className="hero-actions" id="hero-cta">
                <BookingLink label={PRIMARY_LABEL} href={site.bookingUrl} />
                <BookingLink
                  variant="barber"
                  label={site.barbers[0].bookingLabel}
                  href={site.barbers[0].bookingUrl ?? site.bookingUrl}
                />
              </div>
              <p className="muted">{site.address}</p>
            </div>
            {site.heroPhoto ? (
              <img className="hero-photo" src={site.heroPhoto.src} alt={site.heroPhoto.alt} />
            ) : null}
          </div>
        </section>

        {hasServices ? (
          <section className="section" id="szolgaltatasok">
            <div className="wrap">
              <h2>Szolgáltatások és árak</h2>
              <ul className="services">
                {site.services.map((s) => (
                  <li key={s.name} className="service-row">
                    <span className="service-name">{s.name}</span>
                    <span className="muted">{s.duration}</span>
                    <span className="figure">{s.price}</span>
                  </li>
                ))}
              </ul>
              <BookingLink label={PRIMARY_LABEL} href={site.bookingUrl} />
            </div>
          </section>
        ) : null}

        <section className="section" id="fodraszaink">
          <div className="wrap">
            <h2>Válassz borbélyt</h2>
            <div className="barbers">
              {site.barbers.map((b) => (
                <article key={b.name} className="barber-card">
                  {b.photo ? <img src={b.photo.src} alt={b.photo.alt} loading="lazy" /> : null}
                  <h3>{b.name}</h3>
                  {b.profile ? <p>{b.profile}</p> : null}
                  <BookingLink variant="barber" label={b.bookingLabel} href={b.bookingUrl ?? site.bookingUrl} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {hasGallery ? (
          <section className="section" id="munkaink">
            <div className="wrap">
              <h2>Munkáink</h2>
              <Gallery items={site.gallery} />
              <BookingLink label={PRIMARY_LABEL} href={site.bookingUrl} />
            </div>
          </section>
        ) : null}

        <section className="section" id="latogatas">
          <div className="wrap visit-grid">
            <div>
              <h2>Látogass el hozzánk</h2>
              <p className="address">{site.address}</p>
              {site.hours.length > 0 ? (
                <dl className="hours">
                  {site.hours.map((h) => (
                    <div key={h.day} className="hours-row">
                      <dt>{h.day}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <div className="visit-actions">
                <BookingLink label={PRIMARY_LABEL} href={site.bookingUrl} />
                {site.phone ? (
                  <a className="btn btn-barber" href={`tel:${site.phone}`}>
                    Hívás: {site.phoneDisplay ?? site.phone}
                  </a>
                ) : null}
              </div>
            </div>
            <MapConsent address={site.address} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>
            <strong>{site.name}</strong>
            <br />
            {site.address}
          </p>
          {site.phone ? (
            <p>
              <a className="text-link" href={`tel:${site.phone}`}>
                {site.phoneDisplay ?? site.phone}
              </a>
            </p>
          ) : null}
          <p>
            <BookingLink variant="text" label={PRIMARY_LABEL} href={site.bookingUrl} />
          </p>
        </div>
      </footer>

      <StickyBar bookingUrl={site.bookingUrl} phone={site.phone} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

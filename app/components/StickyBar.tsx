'use client';

import { useEffect, useState } from 'react';
import { BookingLink } from './BookingLink';
import { PRIMARY_LABEL } from '../site-config';

type Props = { bookingUrl: string | null; phone: string | null };

// Mobile-only bar, shown once the hero booking button has scrolled out of view.
export function StickyBar({ bookingUrl, phone }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById('hero-cta');
    if (!target || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={visible ? 'sticky-bar is-visible' : 'sticky-bar'} aria-hidden={visible ? undefined : true}>
      <BookingLink label={PRIMARY_LABEL} href={bookingUrl} />
      {phone ? (
        <a className="btn btn-barber" href={`tel:${phone}`} tabIndex={visible ? 0 : -1}>
          Hívás
        </a>
      ) : null}
    </div>
  );
}

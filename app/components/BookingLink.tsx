import { NEW_TAB } from '../site-config';

type Props = {
  label: string;
  href: string | null;
  variant?: 'primary' | 'barber' | 'text';
};

// The visible label always announces the new tab when the link really opens one.
// Until the booking address is configured, the link points to the Visit section instead.
export function BookingLink({ label, href, variant = 'primary' }: Props) {
  const className = variant === 'primary' ? 'btn btn-primary' : variant === 'barber' ? 'btn btn-barber' : 'text-link';
  if (!href) {
    return (
      <a className={className} href="#latogatas">
        {label}
      </a>
    );
  }
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {label} {NEW_TAB}
    </a>
  );
}

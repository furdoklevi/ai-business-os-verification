// Single place for the content the client still has to supply.
// Empty values are intentional: sections that need real content are not rendered until it exists.

export type Service = { name: string; duration: string; price: string };
export type Barber = {
  name: string;
  bookingLabel: string;
  bookingUrl: string | null;
  profile: string | null;
  photo: { src: string; alt: string } | null;
};
export type GalleryItem = { src: string; alt: string; category: string; caption?: string };
export type HoursRow = { day: string; time: string };

export const site = {
  name: 'Wanted Barber Shop',
  street: 'Honvéd tér 5',
  city: 'Szeged',
  address: 'Honvéd tér 5, Szeged',
  // Address of the external booking system. Set once confirmed by the client.
  bookingUrl: null as string | null,
  // Phone number for click-to-call, for example '+3662123456'. Set once supplied.
  phone: null as string | null,
  phoneDisplay: null as string | null,
  hours: [] as HoursRow[],
  services: [] as Service[],
  barbers: [
    { name: 'Benji', bookingLabel: 'Foglalás Benjihez', bookingUrl: null, profile: null, photo: null },
    { name: 'Laci', bookingLabel: 'Foglalás Lacihoz', bookingUrl: null, profile: null, photo: null },
  ] as Barber[],
  gallery: [] as GalleryItem[],
  heroPhoto: null as { src: string; alt: string } | null,
};

export const PRIMARY_LABEL = 'Időpontot foglalok';
export const NEW_TAB = '(új lapon nyílik)';

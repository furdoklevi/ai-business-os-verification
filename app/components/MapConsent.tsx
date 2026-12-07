'use client';

import { useState } from 'react';

export function MapConsent({ address }: { address: string }) {
  const [loaded, setLoaded] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  if (loaded) {
    return (
      <div className="map-box">
        <iframe title={`Térkép: ${address}`} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    );
  }
  return (
    <div className="map-box map-placeholder">
      <p>A térkép betöltésekor adatot küldünk a térképszolgáltatónak. A cím szövegesen mindig látható: {address}.</p>
      <button type="button" className="btn btn-barber" onClick={() => setLoaded(true)}>
        Térkép megnyitása
      </button>
    </div>
  );
}

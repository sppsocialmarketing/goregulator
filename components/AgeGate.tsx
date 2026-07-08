'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'regulator-age-confirmed';

export function AgeGate() {
  const [isVisible, setIsVisible] = useState(false);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    const confirmed = window.localStorage.getItem(STORAGE_KEY);
    if (confirmed !== 'yes') setIsVisible(true);
  }, []);

  function accept() {
    window.localStorage.setItem(STORAGE_KEY, 'yes');
    setIsVisible(false);
  }

  if (!isVisible) return null;

  return (
    <div className="ageGate" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="ageCard">
        <p className="eyebrow">Adults only</p>
        <h1 id="age-title">Are you 21 or older?</h1>
        <p>
          Regulator products are intended only for adults twenty-one and older in Washington State.
        </p>
        <div className="ageActions">
          <button className="btn primary" onClick={accept}>Yes, enter site</button>
          <button className="btn ghost" onClick={() => setDenied(true)}>No</button>
        </div>
        {denied ? (
          <p className="ageDenied">You must be 21 or older to enter this website.</p>
        ) : null}
      </div>
    </div>
  );
}

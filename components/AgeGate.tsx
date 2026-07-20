'use client';

import { useEffect, useRef, useState } from 'react';

const storageKey = 'regulator-age-confirmed';

export function AgeGate() {
  const [state, setState] = useState<'loading' | 'question' | 'denied' | 'approved'>('loading');
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setState(localStorage.getItem(storageKey) === 'yes' ? 'approved' : 'question');
  }, []);

  useEffect(() => {
    if (state === 'question' || state === 'denied') {
      document.body.style.overflow = 'hidden';
      headingRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [state]);

  if (state === 'loading' || state === 'approved') return null;

  const approve = () => {
    localStorage.setItem(storageKey, 'yes');
    setState('approved');
  };

  return (
    <div className="ageGate" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="ageNoise" />
      <section className="agePanel">
        <p className="sticker">WA · ADULT USE ONLY</p>
        <p className="ageBrand">REGULATOR®</p>
        {state === 'question' ? (
          <>
            <h1 id="age-title" ref={headingRef} tabIndex={-1}>Are you 21 or older?</h1>
            <p>You must be of legal age to enter. Keep it responsible.</p>
            <div className="ageActions">
              <button className="button buttonAcid" onClick={approve}>Yes, enter</button>
              <button className="button buttonGhost" onClick={() => setState('denied')}>No, exit</button>
            </div>
          </>
        ) : (
          <>
            <h1 id="age-title" ref={headingRef} tabIndex={-1}>Access denied.</h1>
            <p>This website is only for adults twenty-one and older.</p>
          </>
        )}
      </section>
    </div>
  );
}

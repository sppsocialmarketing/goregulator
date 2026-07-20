'use client';

import { useEffect, useRef, useState } from 'react';

const storageKey = 'regulator-age-confirmed';

export function AgeGate() {
  const [state, setState] = useState<'loading' | 'question' | 'denied' | 'approved'>('loading');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setState(localStorage.getItem(storageKey) === 'yes' ? 'approved' : 'question');
  }, []);

  useEffect(() => {
    const shell = document.getElementById('site-shell');
    if (state === 'question' || state === 'denied') {
      document.body.style.overflow = 'hidden';
      shell?.setAttribute('inert', '');
      shell?.setAttribute('aria-hidden', 'true');
      headingRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      shell?.removeAttribute('inert');
      shell?.removeAttribute('aria-hidden');
    }
    return () => { document.body.style.overflow = ''; shell?.removeAttribute('inert'); shell?.removeAttribute('aria-hidden'); };
  }, [state]);

  if (state === 'loading' || state === 'approved') return null;

  const approve = () => {
    localStorage.setItem(storageKey, 'yes');
    setState('approved');
  };

  const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const controls = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])') ?? []).filter((element) => !element.hasAttribute('disabled'));
    if (!controls.length) { event.preventDefault(); return; }
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };

  return (
    <div ref={dialogRef} className="ageGate" role="dialog" aria-modal="true" aria-labelledby="age-title" onKeyDown={trapFocus}>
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

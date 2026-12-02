'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useIsPresent, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { collections, vapeCollections, type CollectionId, type Strain } from '@/lib/showroom';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));
const count = (value: number) => String(value).padStart(2, '0');
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function Package({ strain, collectionId, index, active, position }: {
  strain: Strain;
  collectionId: CollectionId;
  index: number;
  active: boolean;
  position: MotionValue<number>;
}) {
  const isSugarWax = collectionId === 'sugar-wax';
  const transform = useTransform(position, (value) => {
    const offset = clamp(index - value, -4, 4);
    const distance = Math.abs(offset);
    const x = Math.sign(offset) * 58 * (1 - Math.exp(-distance * 0.85)) / (1 - Math.exp(-0.85));
    const z = -distance * 210;
    return `translate3d(${x}%, 0, ${z}px)`;
  });
  const opacity = useTransform(position, (value) => {
    return clamp(1 - Math.abs(index - value) * 0.29, 0, 1);
  });

  return (
    <motion.div className={isSugarWax ? 'package package-wax' : 'package'} style={{ transform, opacity }} aria-hidden={!active}>
      <Image
        src={`/showroom/${collectionId}/${strain.id}.webp`}
        alt={`Regulator ${collections[collectionId].name} ${strain.name} ${isSugarWax ? 'packaging' : 'vape packaging'}`}
        fill
        sizes={isSugarWax ? '(max-width: 540px) 73vw, 395px' : '(max-width: 540px) 58vw, 320px'}
        loading="eager"
        fetchPriority={index === 0 ? 'high' : 'auto'}
        draggable={false}
      />
    </motion.div>
  );
}

function Gallery({ collectionId, reduced }: { collectionId: CollectionId; reduced: boolean }) {
  const collection = collections[collectionId];
  const { strains } = collection;
  const [index, setIndex] = useState(0);
  const currentIndex = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const target = useMotionValue(0);
  const spring = useSpring(target, { stiffness: 220, damping: 29, mass: 0.85 });
  const isPresent = useIsPresent();
  const position = reduced ? target : spring;
  const strain = strains[index];
  const last = strains.length - 1;

  useEffect(() => {
    const element = stage.current;
    if (!element || last < 1 || !isPresent) return;
    let pending = 0;
    let previousTime = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      const vertical = Math.abs(event.deltaY) >= Math.abs(event.deltaX);
      const delta = vertical ? event.deltaY : event.deltaX;
      if (!delta) return;
      event.preventDefault();
      const now = performance.now();
      if (now - previousTime > 160 || Math.sign(delta) !== Math.sign(pending)) pending = 0;
      previousTime = now;
      const units = event.deltaMode === 1 ? 28 : event.deltaMode === 2 ? 100 : 1;
      pending += clamp(delta * units, -100, 100);
      if (Math.abs(pending) < 54) return;
      const next = clamp(currentIndex.current + Math.sign(pending), 0, last);
      pending = 0;
      currentIndex.current = next;
      target.set(next);
      setIndex(next);
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [isPresent, last, target]);

  function goTo(value: number) {
    const next = clamp(value, 0, last);
    currentIndex.current = next;
    target.set(next);
    setIndex(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || last < 1) return;
    const next = {
      ArrowRight: currentIndex.current + 1, ArrowDown: currentIndex.current + 1,
      ArrowLeft: currentIndex.current - 1, ArrowUp: currentIndex.current - 1,
      Home: 0, End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    goTo(next);
  }

  return (
    <section className="gallery grid min-h-0" aria-label={`${collection.name} product gallery`} onKeyDown={onKeyDown} inert={!isPresent} aria-hidden={!isPresent}>
      <div className="collection-note text-center">
        <p>{collection.description}</p>
      </div>
      <div
        className="stage relative min-h-0"
        ref={stage}
        tabIndex={strain ? 0 : undefined}
        role={strain ? 'group' : undefined}
        aria-label={strain ? 'Product stack. Use arrow keys to browse.' : undefined}
      >
        {strain ? (
          <div className="depth">
            <motion.div
              className="stack"
              onPan={(_, info) => {
                if (reduced) return;
                const offset = Math.abs(info.offset.x) >= Math.abs(info.offset.y) ? info.offset.x : info.offset.y;
                target.set(clamp(currentIndex.current - offset / 165, 0, last));
              }}
              onPanEnd={(event, info) => {
                const horizontal = Math.abs(info.offset.x) >= Math.abs(info.offset.y);
                const offset = horizontal ? info.offset.x : info.offset.y;
                const velocity = horizontal ? info.velocity.x : info.velocity.y;
                const projected = offset + clamp(velocity * 0.09, -100, 100);
                const steps = event.type !== 'pointercancel' && Math.abs(offset) > 22 && Math.abs(projected) > 42
                  ? -Math.sign(projected) * clamp(Math.round(Math.abs(projected) / 150), 1, 3)
                  : 0;
                goTo(currentIndex.current + steps);
              }}
            >
              {strains.map((item, i) => Math.abs(i - index) <= 4 && (
                <Package key={item.id} strain={item} collectionId={collectionId} index={i} active={i === index} position={position} />
              ))}
            </motion.div>
          </div>
        ) : (
          <div className="empty-state text-center">
            <h1>{collection.name}</h1>
            <p>Product photos are unavailable.</p>
          </div>
        )}
      </div>
      <div className="gallery-footer grid items-center">
        {strain && (
          <>
            <button className="gallery-arrow previous" type="button" onClick={() => goTo(currentIndex.current - 1)} disabled={index === 0} aria-label="Previous product"><ChevronLeft size={19} strokeWidth={1.5} /></button>
            <div className="strain-details text-center" aria-live="polite" aria-atomic="true">
              <h1>{strain.name}</h1>
              {strain.classification && <p>{strain.classification}</p>}
            </div>
            <button className="gallery-arrow next" type="button" onClick={() => goTo(currentIndex.current + 1)} disabled={index === last} aria-label="Next product"><ChevronRight size={19} strokeWidth={1.5} /></button>
            <p className="position text-center" aria-label={`Product ${index + 1} of ${strains.length}`}>{count(index + 1)} <span>/</span> {count(strains.length)}</p>
          </>
        )}
      </div>
    </section>
  );
}

export function Showroom({ initialCollection = 'classic' }: { initialCollection?: CollectionId }) {
  const [{ collectionId, revision }, setCollection] = useState({ collectionId: initialCollection, revision: 0 });
  const [lastVape, setLastVape] = useState<Exclude<CollectionId, 'sugar-wax'>>(initialCollection === 'sugar-wax' ? 'classic' : initialCollection);
  const reduced = useSyncExternalStore(subscribeToReducedMotion, () => window.matchMedia(reducedMotionQuery).matches, () => false);
  const isVape = collectionId !== 'sugar-wax';

  function select(id: CollectionId) {
    if (id !== 'sugar-wax') setLastVape(id);
    setCollection((previous) => previous.collectionId === id ? previous : { collectionId: id, revision: previous.revision + 1 });
  }

  return (
    <main className="showroom grid">
      <header className="showroom-heading flex flex-col items-center">
        <Image className="showroom-logo" src="/brand/regulator-logo.svg" width={152} height={108} alt="Regulator" preload />
        <nav className="showroom-navigation grid justify-items-center" aria-label="Product collections">
          <div className="category-switch flex items-center">
            <button type="button" aria-pressed={isVape} onClick={() => select(lastVape)}>Vape</button>
            <button type="button" aria-pressed={!isVape} onClick={() => select('sugar-wax')}>Sugar Wax</button>
          </div>
          <div className="vape-collections flex items-center" role="group" aria-label="Vape collections" hidden={!isVape}>
            {vapeCollections.map((id) => (
              <button key={id} type="button" aria-pressed={id === collectionId} onClick={() => select(id)}>{collections[id].name}</button>
            ))}
          </div>
        </nav>
      </header>
      <div className="collection-frame relative min-h-0">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={revision}
            className="collection-layer absolute inset-0 grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: 'none' }}
            transition={{ duration: reduced ? 0 : 0.24 }}
          >
            <Gallery collectionId={collectionId} reduced={reduced} />
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}

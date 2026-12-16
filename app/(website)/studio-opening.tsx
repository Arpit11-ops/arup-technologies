import type { CSSProperties } from "react";
import Image from "next/image";
import styles from "./studio.module.css";

const playOpening = `(() => {
  const opening = document.getElementById('arup-studio-opening');
  const eligible = matchMedia('(min-width: 1000px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
  if (!opening || !eligible || location.hash) return;

  try {
    const key = 'arup-studio-opening-v1';
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    return;
  }

  opening.dataset.intro = 'true';
  opening.dataset.running = 'true';
  const inputEvents = ['pointerdown', 'keydown', 'wheel'];

  function finish() {
    clearTimeout(timer);
    delete opening.dataset.running;
    inputEvents.forEach(event => removeEventListener(event, skip, true));
  }

  function skip() {
    delete opening.dataset.intro;
    finish();
  }

  const timer = setTimeout(finish, 1720);
  inputEvents.forEach(event => addEventListener(event, skip, { capture: true, passive: true }));
})();`;

export function StudioOpening() {
  return (
    <>
      <div id="arup-studio-opening" className={styles.opening} aria-hidden="true" suppressHydrationWarning>
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} className={styles.openingPanel} style={{ "--panel": index } as CSSProperties} />
        ))}
        <div className={styles.openingMark}>
          <Image src="/brand/logo-transparent.webp" alt="" width={148} height={47} loading="eager" />
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: playOpening }} />
    </>
  );
}

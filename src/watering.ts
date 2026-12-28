import { byId } from './dom';

// Feel of the interaction. Adjust these to tune it.
const FALL_MS = 330;
const WIGGLE_MS = 1250;
const WIGGLE_ANGLES = [17, -12, 9, -6, 3.5, -1.5, 0];
const GENTLE_WIGGLE_MS = 1400;
const GENTLE_WIGGLE_ANGLES = [5, -3, 0];
const SPLASH_DOTS = 7;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function setUpWatering(): void {
  const droplet = byId<HTMLImageElement>('droplet');
  const effects = byId('effects');
  const hint = byId('hint');
  const seedling = byId('seedling');
  const leafLeft = byId('leaf-left');
  const leafRight = byId('leaf-right');

  function wiggleLeaves(): void {
    // Opposite directions, so a drop pushes both tips down and outwards.
    wiggle(leafLeft, -1);
    wiggle(leafRight, 1);
    if (!reducedMotion.matches) {
      seedling.animate(
        { scale: ['1 1', '1.02 0.95', '0.99 1.02', '1 1'] },
        { duration: 480, easing: 'ease-out' },
      );
    }
  }

  function water(): void {
    hint.classList.add('is-hidden');

    if (reducedMotion.matches) {
      droplet.animate({ opacity: [1, 0.2, 1] }, { duration: 900, easing: 'ease-in-out' });
      wiggleLeaves();
      return;
    }

    // Each watering gets its own drop, so quick taps never cancel one mid-fall.
    const drop = document.createElement('img');
    drop.src = droplet.src;
    drop.alt = '';
    drop.className = 'falling-drop';
    effects.append(drop);

    const fall = drop.animate(
      { translate: ['0 0', '0 112%'], scale: ['1 1', '0.86 1.08'] },
      { duration: FALL_MS, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)', fill: 'forwards' },
    );
    fall.onfinish = () => {
      drop.remove();
      splash(effects);
      wiggleLeaves();
    };

    // The waiting droplet leaves with the falling one, then forms again.
    droplet.getAnimations().forEach((animation) => animation.cancel());
    droplet.animate(
      [
        { opacity: 0, scale: 0.3 },
        { opacity: 0, scale: 0.3, offset: 0.5 },
        { opacity: 1, scale: 1.08, offset: 0.85 },
        { opacity: 1, scale: 1 },
      ],
      { duration: 1000, easing: 'ease-out' },
    );
  }

  byId('water-button').addEventListener('click', water);
}

function wiggle(leaf: HTMLElement, direction: 1 | -1): void {
  // Start from the current angle so an interrupted wiggle continues smoothly.
  const current = parseFloat(getComputedStyle(leaf).rotate) || 0;
  const gentle = reducedMotion.matches;
  const angles = gentle ? GENTLE_WIGGLE_ANGLES : WIGGLE_ANGLES;

  leaf.getAnimations().forEach((animation) => animation.cancel());
  leaf.animate(
    [current, ...angles.map((angle) => angle * direction)].map((angle) => ({
      rotate: `${angle}deg`,
      easing: 'ease-in-out',
    })),
    { duration: gentle ? GENTLE_WIGGLE_MS : WIGGLE_MS },
  );
}

function splash(container: HTMLElement): void {
  for (let i = 0; i < SPLASH_DOTS; i++) {
    const dot = document.createElement('span');
    dot.className = 'splash-dot';
    container.append(dot);

    // Percentages are relative to the dot, so the splash scales with the scene.
    const spread = (i / (SPLASH_DOTS - 1)) * 2 - 1;
    const x = spread * 520 + (Math.random() - 0.5) * 120;
    const peak = -(260 + Math.random() * 260) * (1 - Math.abs(spread) * 0.4);
    const size = 0.5 + Math.random() * 0.6;

    dot.animate(
      [
        { translate: '0 0', scale: size, opacity: 1, easing: 'ease-out' },
        { translate: `${x * 0.6}% ${peak}%`, scale: size, opacity: 1, offset: 0.4, easing: 'ease-in' },
        { translate: `${x}% 260%`, scale: size * 0.5, opacity: 0 },
      ],
      { duration: 560 + Math.random() * 160, fill: 'forwards' },
    ).onfinish = () => dot.remove();
  }
}

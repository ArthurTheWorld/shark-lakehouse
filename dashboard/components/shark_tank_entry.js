// Tanque de tubaroes em ASCII para o painel (Streamlit CCv2). Usa o componente `ocean` do asciify-engine.
import { ocean } from 'asciify-engine/kit';

const tanks = new WeakMap();

export default function (component) {
  const { parentElement, data } = component;
  const host = parentElement.querySelector('.tank');
  if (!host) return;
  const title = parentElement.querySelector('.tank-title');
  const sub = parentElement.querySelector('.tank-sub');
  if (title) title.textContent = (data && data.title) || '';
  if (sub) sub.textContent = (data && data.subtitle) || '';
  let state = tanks.get(parentElement);
  if (!state) {
    const sea = ocean(host, {
      creatures: [
        { kind: 'shark', size: 1.5 }, { kind: 'shark', size: 1.1 }, { kind: 'hammerhead', size: 1.3 },
        { kind: 'school', count: 26 }, { kind: 'school', count: 16 },
      ],
      palette: { shark: '#BF5FFF', hammerhead: '#BF5FFF', school: '#6f6f6f', fish: '#6f6f6f' },
      accents: false,
      look: { cellSize: 9 },
      depth: 0.5,
      speed: 0.8,
      edges: 'turn',
      seed: 7,
      label: 'Tanque em ASCII com tubaroes e cardumes nadando',
    });
    state = { sea };
    tanks.set(parentElement, state);
  }
  return () => {
    const s = tanks.get(parentElement);
    if (s) { s.sea.destroy(); tanks.delete(parentElement); }
  };
}

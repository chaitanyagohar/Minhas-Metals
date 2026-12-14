export type StageModel = 'sprocket' | 'flange';

interface StageTarget {
  model: StageModel;
  mode: string;
  pos: string;
  hud: string;
}

export const stage = {
  ready: false,
  px: 0,
  py: 0,
  target: { model: 'sprocket', mode: 'solid', pos: 'hide', hud: 'none' } as StageTarget,
  onTarget: null as (() => void) | null,
};

// spec format: "model mode position hud", use "-" to keep the current value
export function setStage(spec: string) {
  const [m, mo, p, h] = spec.split(' ');
  if (m === 'sprocket' || m === 'flange') stage.target.model = m;
  if (mo && mo !== '-') stage.target.mode = mo;
  stage.target.pos = p || 'hide';
  stage.target.hud = h || 'none';
  document.querySelectorAll<HTMLElement>('.hud-g').forEach((g) => g.classList.toggle('on', g.dataset.g === stage.target.hud));
  stage.onTarget?.();
}

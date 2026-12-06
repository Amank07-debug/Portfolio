/** Per-frame values shared by the scene and the HUD without React re-renders. */
export const runtime = {
  player: { x: 0, y: 0, z: 56, face: Math.PI },
  cam: { yaw: 0, pitch: 0.38, dist: 9 },
  input: { x: 0, z: 0, sprint: false, jump: false },
};

const keys = new Set<string>();

export function bindKeyboard() {
  const sync = () => {
    const i = runtime.input;
    i.z = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
    i.x = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
    i.sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
  };
  const down = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement)?.closest('input, textarea')) return;
    keys.add(e.code);
    if (e.code === 'Space') {
      runtime.input.jump = true;
      e.preventDefault();
    }
    sync();
  };
  const up = (e: KeyboardEvent) => {
    keys.delete(e.code);
    sync();
  };
  const blur = () => {
    keys.clear();
    sync();
  };
  window.addEventListener('keydown', down);
  window.addEventListener('keyup', up);
  window.addEventListener('blur', blur);
  return () => {
    window.removeEventListener('keydown', down);
    window.removeEventListener('keyup', up);
    window.removeEventListener('blur', blur);
  };
}

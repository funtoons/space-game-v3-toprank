// input.js — keyboard and mouse, translated into plain intentions.
export function createInput(canvas, onAction, onClick) {
  const keys = new Set();
  const input = { thrust: false, left: false, right: false, brake: false, mouseX: 0, mouseY: 0 };
  function refresh() {
    input.thrust = keys.has('KeyW') || keys.has('ArrowUp');
    input.left = keys.has('KeyA') || keys.has('ArrowLeft');
    input.right = keys.has('KeyD') || keys.has('ArrowRight');
    input.brake = keys.has('KeyS') || keys.has('ArrowDown');
  }
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    keys.add(event.code); refresh();
    const actions = {
      KeyE: 'scan', KeyL: 'land', KeyM: 'map', KeyO: 'outfit',
      KeyB: 'builds', KeyP: 'pause', Space: 'pause', KeyR: 'refuel',
      Digit1: 'build0', Digit2: 'build1', Digit3: 'build2', Escape: 'space',
    };
    if (actions[event.code]) { event.preventDefault(); onAction(actions[event.code]); }
  });
  window.addEventListener('keyup', (event) => { keys.delete(event.code); refresh(); });
  canvas.addEventListener('mousemove', (event) => {
    const rect = canvas.getBoundingClientRect();
    input.mouseX = (event.clientX - rect.left) * (canvas.width / rect.width);
    input.mouseY = (event.clientY - rect.top) * (canvas.height / rect.height);
  });
  canvas.addEventListener('click', () => onClick(input.mouseX, input.mouseY));
  return input;
}

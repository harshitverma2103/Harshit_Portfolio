import { T, rig, heroScene, frame, floor, setEyes, HERO } from "./models";

// Starts the live lab inside `box`. Returns { mood, stop }, or null without WebGL.
export function startScene(box, onReady) {
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return null;
  }
  const [width, height, view] = HERO;
  const scene = new T.Scene();
  rig(renderer, scene);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const lab = heroScene();
  const { cam, c: center } = frame(lab, width, height, view);
  const home = cam.position.clone();
  scene.add(lab, floor(0));

  const repro = lab.userData.repro;
  const { head, eyes, ant, held } = repro.userData;
  const heldAngle = held.rotation.z;
  const pointer = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  let frameId = 0;
  let moodTimer;

  const resize = () => renderer.setSize(box.clientWidth, (box.clientWidth * height) / width, false);
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(box);

  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  box.append(canvas);

  const onPointer = (e) => {
    const b = box.getBoundingClientRect();
    const clamp = (n) => T.MathUtils.clamp(n, -1, 1);
    pointer.x = clamp(((e.clientX - b.left - b.width * 0.5) / b.width) * 1.6);
    pointer.y = clamp(((e.clientY - b.top - b.height * 0.4) / b.height) * 1.4);
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  const draw = (ms) => {
    const t = ms / 1000;
    look.x += (pointer.x - look.x) * 0.08;
    look.y += (pointer.y - look.y) * 0.08;
    head.rotation.set(0.02 + look.y * 0.24, -0.02 + look.x * 0.5, 0.03 - look.x * 0.05);
    head.position.y = 2.85 + Math.sin(t * 1.8) * 0.025;
    ant.rotation.z = Math.sin(t * 2.6) * 0.09;
    held.rotation.z = heldAngle + Math.sin(t * 1.4) * 0.07;
    eyes.scale.y = t % 4.3 < 0.12 ? 0.12 : 1; // blink
    cam.position.set(home.x + look.x * 0.9, home.y - look.y * 0.35, home.z);
    cam.lookAt(center);
    renderer.render(scene, cam);
  };
  const loop = (ms) => {
    draw(ms);
    frameId = requestAnimationFrame(loop);
  };

  // Only animate while the hero is on screen.
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frameId);
    if (entry.isIntersecting) frameId = requestAnimationFrame(loop);
  });
  visibility.observe(box);

  draw(0);
  onReady();

  return {
    mood(name) {
      setEyes(repro, name);
      clearTimeout(moodTimer);
      moodTimer = setTimeout(() => setEyes(repro, "idle"), 1800);
    },
    stop() {
      cancelAnimationFrame(frameId);
      clearTimeout(moodTimer);
      visibility.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      renderer.dispose();
      canvas.remove();
    },
  };
}

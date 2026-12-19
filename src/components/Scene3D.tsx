import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** Fixed full-screen 3D background: wireframe shapes + particle field that react to mouse and scroll. */
export default function Scene3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return; // no WebGL: the CSS gradient background remains
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.innerWidth < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    // Main wireframe icosahedron
    const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.2, 1),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.35 })
    );
    ico.position.set(isSmall ? 0 : 3.2, 0.3, 0);
    scene.add(ico);

    // Inner glowing core
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.9, 0),
      new THREE.MeshBasicMaterial({ color: 0xa78bfa, wireframe: true, transparent: true, opacity: 0.7 })
    );
    core.position.copy(ico.position);
    scene.add(core);

    // Torus knot floating on the left
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.8, 0.22, 120, 12),
      new THREE.MeshBasicMaterial({ color: 0x818cf8, wireframe: true, transparent: true, opacity: 0.22 })
    );
    knot.position.set(isSmall ? -3.4 : -7.5, -3.6, -3);
    knot.visible = !isSmall;
    scene.add(knot);

    // Particle field
    const count = isSmall ? 700 : 1600;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.035, transparent: true, opacity: 0.8 })
    );
    scene.add(particles);

    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    let raf = 0;
    let running = true;
    const clock = new THREE.Clock();

    const render = () => {
      if (!running) return;
      const t = clock.getElapsedTime();
      const scroll = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      const speed = reduceMotion ? 0 : 1;

      ico.rotation.x = t * 0.12 * speed + scroll * 2;
      ico.rotation.y = t * 0.18 * speed + scroll * 3;
      core.rotation.x = -t * 0.35 * speed;
      core.rotation.y = t * 0.4 * speed;
      knot.rotation.x = t * 0.2 * speed;
      knot.rotation.y = t * 0.15 * speed;
      particles.rotation.y = t * 0.012 * speed + scroll * 0.6;

      // Smooth parallax from the mouse + scroll travel
      camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.5 - scroll * 3 - camera.position.y) * 0.04;
      camera.lookAt(0, camera.position.y * 0.4, 0);

      // Fade the scene once the hero is scrolled away so text stays readable
      const fade = Math.min(1, Math.max(0.22, 1 - window.scrollY / (window.innerHeight * 0.85)));
      mount.style.opacity = String(fade * (isSmall ? 0.55 : 1));

      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };
    render();

    // Pause when the tab is hidden to save battery
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        render();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      [ico, core, knot, particles].forEach((o) => {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="scene3d" aria-hidden="true" />;
}

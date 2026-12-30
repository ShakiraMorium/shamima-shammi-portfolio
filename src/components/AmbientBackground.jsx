import { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 52;

export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let cancelled = false;
    let cleanup = () => {};

    import('three').then((THREE) => {
      if (cancelled) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          powerPreference: 'low-power'
        });
      } catch (error) {
        console.warn(
          'AmbientBackground: WebGL renderer unavailable; ambient animation is disabled.',
          error
        );
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 1000);
      camera.position.z = 500;

      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(PARTICLE_COUNT * 3);
      const xPositions = new Float32Array(PARTICLE_COUNT);
      const yPositions = new Float32Array(PARTICLE_COUNT);
      const phases = new Float32Array(PARTICLE_COUNT);
      const drifts = new Float32Array(PARTICLE_COUNT);

      for (let index = 0; index < PARTICLE_COUNT; index += 1) {
        xPositions[index] = Math.random();
        yPositions[index] = Math.random();
        phases[index] = Math.random() * Math.PI * 2;
        drifts[index] = 2 + Math.random() * 5;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        color: 0xd4af37,
        size: 2,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        sizeAttenuation: false
      });
      scene.add(new THREE.Points(geometry, material));

      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      let reducedMotion = motionQuery.matches;
      let pageVisible = document.visibilityState === 'visible';
      let animationFrameId = null;
      let width = 0;
      let height = 0;
      let elapsed = 0;
      let scrollProgress = 0;

      const draw = () => {
        const positionAttribute = geometry.getAttribute('position');
        for (let index = 0; index < PARTICLE_COUNT; index += 1) {
          const offset = index * 3;
          positions[offset] = xPositions[index] * width - width / 2
            + Math.sin(elapsed + phases[index]) * drifts[index];
          positions[offset + 1] = yPositions[index] * height - height / 2
            + Math.cos(elapsed * 0.8 + phases[index]) * drifts[index]
            - scrollProgress * height * 0.18;
          positions[offset + 2] = 0;
        }
        positionAttribute.needsUpdate = true;
        renderer.render(scene, camera);
      };

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        camera.left = -width / 2;
        camera.right = width / 2;
        camera.top = height / 2;
        camera.bottom = -height / 2;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
        renderer.setSize(width, height, false);
        draw();
      };

      const animate = () => {
        animationFrameId = null;
        if (reducedMotion || !pageVisible) return;
        elapsed += 0.006;
        draw();
        animationFrameId = window.requestAnimationFrame(animate);
      };

      const handleScroll = () => {
        const scrollRange = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        scrollProgress = Math.min(window.scrollY / scrollRange, 1);
        if (reducedMotion) draw();
      };

      const stopAnimation = () => {
        if (animationFrameId !== null) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      };

      const startAnimation = () => {
        if (reducedMotion || !pageVisible || animationFrameId !== null) return;
        animationFrameId = window.requestAnimationFrame(animate);
      };

      const handleMotionChange = (event) => {
        reducedMotion = event.matches;
        stopAnimation();
        if (reducedMotion) draw();
        else startAnimation();
      };

      const handleVisibilityChange = () => {
        pageVisible = document.visibilityState === 'visible';
        if (pageVisible) {
          draw();
          startAnimation();
        } else {
          stopAnimation();
        }
      };

      resize();
      startAnimation();
      window.addEventListener('resize', resize);
      window.addEventListener('scroll', handleScroll, { passive: true });
      document.addEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.addEventListener('change', handleMotionChange);

      cleanup = () => {
        stopAnimation();
        window.removeEventListener('resize', resize);
        window.removeEventListener('scroll', handleScroll);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        motionQuery.removeEventListener('change', handleMotionChange);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
      };
    }).catch((error) => {
      if (!cancelled) {
        console.error(
          'AmbientBackground: failed to initialize Three.js; continuing without ambient animation.',
          error
        );
      }
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div className="ambient-background" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

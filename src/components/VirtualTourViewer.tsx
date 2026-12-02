import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d } from 'lucide-react';

interface VirtualTourViewerProps {
  imageUrl: string;
  title: string;
}

export function VirtualTourViewer({ imageUrl, title }: VirtualTourViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 1000);
    camera.position.set(0, 0, 0.1);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const geometry = new THREE.SphereGeometry(50, 48, 32);
    geometry.scale(-1, 1, 1);

    const loader = new THREE.TextureLoader();
    const texture = loader.load(imageUrl);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshBasicMaterial({ map: texture });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let isPointerDown = false;
    let lon = 0;
    let lat = 0;
    let startX = 0;
    let startY = 0;
    let startLon = 0;
    let startLat = 0;
    let frameId = 0;

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      setDragging(true);
      startX = e.clientX;
      startY = e.clientY;
      startLon = lon;
      startLat = lat;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDown) return;
      lon = (startX - e.clientX) * 0.14 + startLon;
      lat = Math.max(-40, Math.min(40, (e.clientY - startY) * 0.12 + startLat));
    };

    const onPointerUp = () => {
      isPointerDown = false;
      setDragging(false);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isPointerDown && !prefersReduced) {
        lon += 0.04;
      }
      const phi = THREE.MathUtils.degToRad(90 - lat);
      const theta = THREE.MathUtils.degToRad(lon);
      camera.lookAt(
        50 * Math.sin(phi) * Math.cos(theta),
        50 * Math.cos(phi),
        50 * Math.sin(phi) * Math.sin(theta)
      );
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [imageUrl]);

  return (
    <div className="relative border border-stone-200 bg-[#0B192C] overflow-hidden">
      <div
        ref={containerRef}
        className={`w-full h-[360px] md:h-[440px] ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        aria-label={`Visualizador panorâmico interativo de ${title}`}
      />
      <div className="flex items-center justify-between px-4 py-3 bg-[#0B192C] text-white text-xs">
        <div className="flex items-center gap-2">
          <Rotate3d className="w-4 h-4 text-[#C89D46]" />
          <span>Visualização Panorâmica Interativa (arraste para explorar)</span>
        </div>
        <span className="text-white/60">Baseado na fotografia real do imóvel</span>
      </div>
    </div>
  );
}

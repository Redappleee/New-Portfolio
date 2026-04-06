"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0.2, 4.7);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.35, 20);
    const material = new THREE.MeshPhysicalMaterial({
      color: "#6ae6bc",
      metalness: 0.35,
      roughness: 0.15,
      transmission: 0.42,
      transparent: true,
      opacity: 0.9,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1
    });

    const orb = new THREE.Mesh(geometry, material);
    scene.add(orb);

    const wire = new THREE.Mesh(
      geometry.clone(),
      new THREE.MeshBasicMaterial({
        color: "#82A2FF",
        wireframe: true,
        transparent: true,
        opacity: 0.25
      })
    );
    wire.scale.set(1.08, 1.08, 1.08);
    scene.add(wire);

    const ambient = new THREE.AmbientLight("#ffffff", 1.1);
    scene.add(ambient);

    const lightA = new THREE.PointLight("#82A2FF", 16, 20);
    lightA.position.set(3.5, 3, 4);
    scene.add(lightA);

    const lightB = new THREE.PointLight("#6ae6bc", 14, 20);
    lightB.position.set(-3.5, -2, -3);
    scene.add(lightB);

    const clock = new THREE.Clock();
    let raf = 0;

    const animate = () => {
      const t = clock.getElapsedTime();

      orb.rotation.x = t * 0.22;
      orb.rotation.y = t * 0.28;
      orb.position.y = Math.sin(t * 0.9) * 0.18;

      wire.rotation.x = -t * 0.16;
      wire.rotation.y = t * 0.2;
      wire.position.y = orb.position.y;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    const onResize = () => {
      if (!mount) {
        return;
      }

      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    window.addEventListener("resize", onResize);
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      mount.removeChild(renderer.domElement);
      geometry.dispose();
      wire.geometry.dispose();
      material.dispose();
      (wire.material as THREE.Material).dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-85">
      <div ref={mountRef} className="h-full w-full" />
    </div>
  );
}

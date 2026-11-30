import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Premium 3D Interactive Three.js Web Experience.
 * Features:
 * - Glowing Cyber Icosahedron with glass-faceted core & outer wireframe exoskeleton
 * - Orbiting planetary satellite rings with glowing coordinate nodes
 * - Luminous particle cloud responding to cursor movement
 * - Smooth dampening mouse tilt & interactive quaternion interpolation
 * - Optimized for mobile & handles cleanup gracefully
 */
export default function Hero3DCanvas() {
  const mountRef = useRef(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect WebGL capability
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 6;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const cyanPointLight = new THREE.PointLight(0x06b6d4, 3, 50);
    cyanPointLight.position.set(4, 3, 4);
    scene.add(cyanPointLight);

    const purplePointLight = new THREE.PointLight(0xa855f7, 3, 50);
    purplePointLight.position.set(-4, -3, 3);
    scene.add(purplePointLight);

    // Root Group for 3D Interactive Object
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Inner Crystalline Icosahedron Core
    const innerGeo = new THREE.IcosahedronGeometry(1.4, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      emissive: 0x083344,
      emissiveIntensity: 0.4,
      roughness: 0.1,
      metalness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: false,
      flatShading: true
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    mainGroup.add(innerCore);

    // 2. Outer Glowing Wireframe Cage
    const wireGeo = new THREE.IcosahedronGeometry(1.68, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    const wireframeMesh = new THREE.Mesh(wireGeo, wireMat);
    mainGroup.add(wireframeMesh);

    // 3. Coordinate Vertex Nodes on wireframe vertices
    const nodeGeo = new THREE.SphereGeometry(0.045, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    const positions = wireGeo.attributes.position;
    const vertexNodeGroup = new THREE.Group();
    for (let i = 0; i < positions.count; i += 3) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(
        positions.getX(i),
        positions.getY(i),
        positions.getZ(i)
      );
      vertexNodeGroup.add(node);
    }
    mainGroup.add(vertexNodeGroup);

    // 4. Orbiting Cyber Ring 1 (Cyan)
    const ringGeo1 = new THREE.TorusGeometry(2.35, 0.02, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.6
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    mainGroup.add(ring1);

    // 5. Orbiting Cyber Ring 2 (Purple)
    const ringGeo2 = new THREE.TorusGeometry(2.55, 0.018, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.5
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 3;
    mainGroup.add(ring2);

    // 6. Floating Ambient Particle Nebula
    const particleCount = 450;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorCyan = new THREE.Color(0x38bdf8);
    const colorPurple = new THREE.Color(0xc084fc);

    for (let i = 0; i < particleCount; i++) {
      const r = 2.0 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);

      const mixedColor = Math.random() > 0.5 ? colorCyan : colorPurple;
      particleColors[i * 3] = mixedColor.r;
      particleColors[i * 3 + 1] = mixedColor.g;
      particleColors[i * 3 + 2] = mixedColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    // Pointer Interactive Tracking
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.8;
      targetY = y * 0.8;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();
    let animationId;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth dampening towards target mouse coordinates
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      // Rotate 3D Core
      innerCore.rotation.x += delta * 0.35;
      innerCore.rotation.y += delta * 0.45;

      wireframeMesh.rotation.x -= delta * 0.2;
      wireframeMesh.rotation.y += delta * 0.25;

      vertexNodeGroup.rotation.x = wireframeMesh.rotation.x;
      vertexNodeGroup.rotation.y = wireframeMesh.rotation.y;

      // Orbit rings
      ring1.rotation.z += delta * 0.4;
      ring2.rotation.z -= delta * 0.35;

      // Pulse ring opacity subtly
      ringMat1.opacity = 0.5 + Math.sin(elapsedTime * 2) * 0.15;
      ringMat2.opacity = 0.45 + Math.cos(elapsedTime * 2) * 0.15;

      // Slowly rotate particle field
      particleCloud.rotation.y = elapsedTime * 0.08;
      particleCloud.rotation.x = Math.sin(elapsedTime * 0.05) * 0.2;

      // Interactive mouse tilt on the main object
      mainGroup.rotation.y = currentX * 0.8;
      mainGroup.rotation.x = -currentY * 0.8;
      mainGroup.position.x = currentX * 0.3;
      mainGroup.position.y = currentY * 0.3;

      // Gentle floating levitation
      mainGroup.position.y += Math.sin(elapsedTime * 1.5) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      // Dispose geometries & materials
      innerGeo.dispose();
      innerMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        <div className="relative w-64 h-64 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-indigo-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center backdrop-blur-xl animate-pulse">
          <div className="w-32 h-32 rounded-2xl bg-cyan-400/10 border border-cyan-400/40 rotate-45 flex items-center justify-center">
            <span className="text-2xl font-mono text-cyan-400">ET // 3D</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] md:h-[500px] lg:h-[550px] flex items-center justify-center">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      
      {/* Interactive prompt hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/70 border border-cyan-500/20 backdrop-blur-md text-[11px] font-mono text-cyan-300/80 shadow-lg shadow-cyan-950/40">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        Interactive 3D Engine · Move pointer to explore
      </div>
    </div>
  );
}

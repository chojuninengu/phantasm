import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GraphNode, GraphEdge } from "../data/mockGraph";

interface GraphCanvasProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  selectedNode: GraphNode | null;
  onSelectNode: (node: GraphNode) => void;
}

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  node: GraphNode | null;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({
  nodes,
  edges,
  selectedNode,
  onSelectNode,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectNode);
  useEffect(() => { onSelectRef.current = onSelectNode; }, [onSelectNode]);

  const nodeObjectsRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const nodeBaseColorsRef = useRef<Map<string, number>>(new Map());

  // Orbit drag state - stored in refs so the animation loop always reads current values
  const isMouseDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const prevMouseRef = useRef({ x: 0, y: 0 });
  const orbitRef = useRef({ yaw: 0, pitch: 0 });

  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, x: 0, y: 0, node: null });

  // ── Effect 1: build scene once per nodes/edges change ────────────────────
  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090a0f, 0.003);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 40, 160);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const pointLight = new THREE.PointLight(0x10b981, 2, 300);
    pointLight.position.set(0, 50, 50);
    scene.add(pointLight);
    const pointLight2 = new THREE.PointLight(0x8b5cf6, 1.5, 300);
    pointLight2.position.set(-60, -30, 40);
    scene.add(pointLight2);

    // Nodes
    const nodeObjects = new Map<string, THREE.Mesh>();
    const nodeBaseColors = new Map<string, number>();
    const nodeCoords = new Map<string, THREE.Vector3>();

    nodes.forEach((node, index) => {
      const angle = (index / nodes.length) * Math.PI * 2;
      const radius = node.type === "zombie" ? 70 : 45 + (index % 3) * 12;
      const x = Math.cos(angle) * radius;
      const y = ((index % 4) - 1.5) * 22;
      const z = Math.sin(angle) * radius;
      const pos = new THREE.Vector3(x, y, z);
      nodeCoords.set(node.id, pos);

      let color = 0x10b981;
      if (node.type === "zombie") color = 0xef4444;
      else if (node.health < 80) color = 0xf59e0b;
      else if (node.type === "core") color = 0x3b82f6;

      nodeBaseColors.set(node.id, color);

      const geometry = new THREE.SphereGeometry(node.type === "zombie" ? 5 : 4, 32, 32);
      const material = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.4,
        roughness: 0.2,
        metalness: 0.8,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(pos);
      mesh.userData = { node };
      scene.add(mesh);
      nodeObjects.set(node.id, mesh);
    });

    // Edges
    edges.forEach((edge) => {
      const src = nodeCoords.get(edge.source);
      const tgt = nodeCoords.get(edge.target);
      if (src && tgt) {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([src, tgt]);
        const lineMat = new THREE.LineBasicMaterial({
          color: edge.type === "calls" ? 0x475569 : 0x334155,
          transparent: true,
          opacity: 0.45,
        });
        scene.add(new THREE.Line(lineGeo, lineMat));
      }
    });

    // Background dust particles
    const dustCount = 300;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i++) {
      dustPositions[i] = (Math.random() - 0.5) * 400;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 1.5,
      color: 0x64748b,
      transparent: true,
      opacity: 0.35,
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    scene.add(dustParticles);

    nodeObjectsRef.current = nodeObjects;
    nodeBaseColorsRef.current = nodeBaseColors;

    // ── Raycaster (shared for click + hover) ──
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const getMeshesAndPos = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      return { meshes: Array.from(nodeObjects.values()), clientX: e.clientX, clientY: e.clientY };
    };

    // Click -  select node
    const handleClick = (e: MouseEvent) => {
      // Ignore if the user just finished dragging
      if (isDraggingRef.current) return;
      const { meshes } = getMeshesAndPos(e);
      const intersects = raycaster.intersectObjects(meshes);
      if (intersects.length > 0) {
        const clicked = intersects[0].object.userData.node as GraphNode;
        if (clicked) onSelectRef.current(clicked);
      }
    };

    // Hover and orbit drag handler
    const handleMouseMove = (e: MouseEvent) => {
      // Orbit drag: ONLY when mouse button is actively held down
      if (isMouseDownRef.current && (e.buttons & 1) === 1) {
        const dx = e.clientX - prevMouseRef.current.x;
        const dy = e.clientY - prevMouseRef.current.y;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
          isDraggingRef.current = true;
        }
        orbitRef.current.yaw += dx * 0.005;
        orbitRef.current.pitch = Math.max(-0.6, Math.min(0.6, orbitRef.current.pitch + dy * 0.005));
        prevMouseRef.current = { x: e.clientX, y: e.clientY };
        return;
      }

      isDraggingRef.current = false;

      const { meshes, clientX, clientY } = getMeshesAndPos(e);
      const intersects = raycaster.intersectObjects(meshes);
      if (intersects.length > 0) {
        const hovered = intersects[0].object.userData.node as GraphNode;
        setTooltip({ visible: true, x: clientX, y: clientY, node: hovered });
        mount.style.cursor = "pointer";
      } else {
        setTooltip((t) => (t.visible ? { ...t, visible: false } : t));
        mount.style.cursor = "";
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      isMouseDownRef.current = true;
      isDraggingRef.current = false;
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isMouseDownRef.current = false;
      requestAnimationFrame(() => {
        isDraggingRef.current = false;
      });
    };

    renderer.domElement.addEventListener("click", handleClick);
    renderer.domElement.addEventListener("mousemove", handleMouseMove);
    renderer.domElement.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    renderer.domElement.addEventListener("mouseleave", () => {
      isMouseDownRef.current = false;
      setTooltip((t) => (t.visible ? { ...t, visible: false } : t));
    });

    // Animation loop
    let animationId: number;
    let isDisposed = false;
    const clock = new THREE.Clock();
    const AUTO_ROTATE_SPEED = 0.05;

    const animate = () => {
      if (isDisposed) return;
      animationId = requestAnimationFrame(animate);
      const delta = clock.getElapsedTime();

      // Auto-rotate when not dragging, orbit when dragging
      if (!isDraggingRef.current) {
        scene.rotation.y = delta * AUTO_ROTATE_SPEED + orbitRef.current.yaw;
      } else {
        scene.rotation.y = orbitRef.current.yaw;
      }
      scene.rotation.x = orbitRef.current.pitch;
      dustParticles.rotation.y = -delta * 0.02;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationId);
      renderer.domElement.removeEventListener("click", handleClick);
      renderer.domElement.removeEventListener("mousemove", handleMouseMove);
      renderer.domElement.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      mount.innerHTML = "";
      nodeObjectsRef.current = new Map();
      nodeBaseColorsRef.current = new Map();
    };
  }, [nodes, edges]);

  // ── Effect 2: selection highlight -  no scene rebuild ─────────────────────
  useEffect(() => {
    nodeObjectsRef.current.forEach((mesh, id) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (!mat) return;
      const isSelected = selectedNode?.id === id;
      mat.emissiveIntensity = isSelected ? 0.9 : 0.4;
      mesh.scale.setScalar(isSelected ? 1.35 : 1.0);
    });
  }, [selectedNode]);

  return (
    <div ref={mountRef} className="w-full h-full relative">
      {/* Hover tooltip */}
      {tooltip.visible && tooltip.node && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{ left: tooltip.x + 14, top: tooltip.y - 10 }}
        >
          <div className="glass-panel rounded-lg px-3 py-2 text-xs border border-white/10 shadow-xl min-w-[160px]">
            <p className="font-semibold text-white leading-tight">{tooltip.node.name}</p>
            <p className="text-slate-400 mt-0.5 capitalize">{tooltip.node.type}</p>
            <div className="mt-1.5 w-full h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${tooltip.node.health}%`,
                  backgroundColor:
                    tooltip.node.health >= 80
                      ? "#10b981"
                      : tooltip.node.health >= 50
                      ? "#f59e0b"
                      : "#ef4444",
                }}
              />
            </div>
            <p
              className="mt-1 font-mono"
              style={{
                color:
                  tooltip.node.health >= 80
                    ? "#10b981"
                    : tooltip.node.health >= 50
                    ? "#f59e0b"
                    : "#ef4444",
              }}
            >
              Health: {tooltip.node.health}%
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Move, Box } from "lucide-react";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function ArchitecturalModel({ lang }: { lang: Locale }) {
  const c = content[lang];
  const mount = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<{
    reset: () => void;
    rotate: (delta: number) => void;
    pause: (value: boolean) => void;
  } | null>(null);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading",
  );
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let cancelled = false;
    let dispose = () => {};
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        Promise.all([
          import("three"),
          import("three/examples/jsm/controls/OrbitControls.js"),
        ])
          .then(([T, { OrbitControls }]) => {
            if (cancelled) return;
            let renderer: InstanceType<typeof T.WebGLRenderer>;
            try {
              renderer = new T.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: "low-power",
              });
            } catch {
              setStatus("fallback");
              return;
            }
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = T.PCFSoftShadowMap;
            renderer.setClearColor(0xedece5, 0);
            host.appendChild(renderer.domElement);
            const scene = new T.Scene();
            const camera = new T.PerspectiveCamera(32, 1, 0.1, 80);
            camera.position.set(11, 8, 12);
            const controls = new OrbitControls(camera, renderer.domElement);
            controls.target.set(0, 1, 0);
            controls.enableDamping = true;
            controls.enableZoom = false;
            controls.enablePan = false;
            controls.minPolarAngle = 0.5;
            controls.maxPolarAngle = Math.PI / 2.15;
            controls.autoRotate = !window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches;
            controls.autoRotateSpeed = 0.5;
            const group = new T.Group();
            scene.add(group);
            const stone = new T.MeshStandardMaterial({
              color: 0xd4c8b1,
              roughness: 0.92,
            });
            const white = new T.MeshStandardMaterial({
              color: 0xf0ece1,
              roughness: 0.85,
            });
            const dark = new T.MeshStandardMaterial({
              color: 0x33483e,
              roughness: 0.28,
              metalness: 0.4,
            });
            const wood = new T.MeshStandardMaterial({
              color: 0x64543f,
              roughness: 0.65,
            });
            const water = new T.MeshStandardMaterial({
              color: 0x647e79,
              metalness: 0.35,
              roughness: 0.14,
            });
            function block(
              w: number,
              h: number,
              d: number,
              x: number,
              y: number,
              z: number,
              material = stone,
            ) {
              const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), material);
              mesh.position.set(x, y, z);
              mesh.castShadow = true;
              mesh.receiveShadow = true;
              group.add(mesh);
              return mesh;
            }
            block(10, 0.24, 8, 0, -0.15, 0, white);
            block(6.5, 0.22, 4.3, -0.4, 0.1, -0.35, white);
            block(6.5, 0.22, 4.3, -0.4, 2.5, -0.35, white);
            block(3.7, 2.25, 3.7, -1.75, 1.32, -0.6);
            block(3.7, 0.3, 3.7, -1.75, 3.94, -0.6, white);
            block(3.7, 1.2, 0.26, -1.75, 3.2, -2.32);
            block(0.3, 1.2, 3.7, -3.45, 3.2, -0.6);
            block(3.1, 1.2, 0.12, -1.6, 3.2, 1.18, dark);
            block(0.15, 2.15, 3.7, -0.06, 1.3, -0.6, dark);
            block(2.8, 2.15, 0.12, 1.45, 1.3, 1.5, dark);
            block(0.25, 2.3, 4.3, 2.75, 1.35, -0.35, white);
            for (let i = 0; i < 10; i++)
              block(0.06, 2.1, 0.12, 0.1 + i * 0.27, 1.3, 1.6, wood);
            block(3, 0.04, 1.5, -0.3, 0.02, 2.9, water);
            block(1.2, 0.12, 0.65, 2.8, 0.07, 2.7, white);
            block(1.5, 0.12, 0.45, 2.8, -0.01, 3.1, white);
            const trunk = new T.Mesh(
              new T.CylinderGeometry(0.06, 0.09, 1.35, 8),
              wood,
            );
            trunk.position.set(-3.8, 0.6, 2.7);
            group.add(trunk);
            const foliageMaterial = new T.MeshStandardMaterial({
              color: 0x687456,
              roughness: 1,
            });
            for (let i = 0; i < 5; i++) {
              const leaf = new T.Mesh(
                new T.IcosahedronGeometry(0.6 + i * 0.03, 1),
                foliageMaterial,
              );
              leaf.position.set(
                -3.8 + Math.sin(i * 2) * 0.3,
                1.4 + (i % 3) * 0.25,
                2.7 + Math.cos(i * 2) * 0.2,
              );
              leaf.scale.y = 0.7;
              leaf.castShadow = true;
              group.add(leaf);
            }
            const ground = new T.Mesh(
              new T.PlaneGeometry(200, 200),
              new T.ShadowMaterial({ opacity: 0.1 }),
            );
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = -0.28;
            ground.receiveShadow = true;
            scene.add(ground);
            scene.add(new T.AmbientLight(0xffffff, 2.3));
            const sun = new T.DirectionalLight(0xfff5df, 4);
            sun.position.set(-3, 10, 6);
            sun.castShadow = true;
            sun.shadow.mapSize.set(1024, 1024);
            sun.shadow.camera.left = -10;
            sun.shadow.camera.right = 10;
            sun.shadow.camera.top = 10;
            sun.shadow.camera.bottom = -10;
            sun.shadow.normalBias = 0.04;
            scene.add(sun);
            const resize = () => {
              const w = host.clientWidth,
                h = host.clientHeight;
              renderer.setSize(w, h);
              camera.aspect = w / h;
              camera.updateProjectionMatrix();
            };
            const ro = new ResizeObserver(resize);
            ro.observe(host);
            resize();
            let frame = 0;
            let visible = true;
            const render = () => {
              if (cancelled) return;
              if (visible) {
                controls.update();
                renderer.render(scene, camera);
              }
              frame = requestAnimationFrame(render);
            };
            const visibility = new IntersectionObserver((e) => {
              visible = e[0].isIntersecting;
            });
            visibility.observe(host);
            controlsRef.current = {
              reset: () => {
                camera.position.set(11, 8, 12);
                controls.target.set(0, 1, 0);
                group.rotation.y = 0;
                controls.update();
              },
              rotate: (delta) => {
                group.rotation.y += delta;
              },
              pause: (value) => {
                controls.autoRotate =
                  !value &&
                  !window.matchMedia("(prefers-reduced-motion: reduce)")
                    .matches;
              },
            };
            setStatus("ready");
            render();
            dispose = () => {
              cancelAnimationFrame(frame);
              ro.disconnect();
              visibility.disconnect();
              controls.dispose();
              scene.traverse((object) => {
                if (object instanceof T.Mesh) {
                  object.geometry.dispose();
                  const mats = Array.isArray(object.material)
                    ? object.material
                    : [object.material];
                  mats.forEach((m) => m.dispose());
                }
              });
              renderer.dispose();
              renderer.domElement.remove();
              controlsRef.current = null;
            };
          })
          .catch(() => {
            if (!cancelled) setStatus("fallback");
          });
      },
      { rootMargin: "180px" },
    );
    observer.observe(host);
    return () => {
      cancelled = true;
      observer.disconnect();
      dispose();
    };
  }, []);
  return (
    <section className="experience-section" id="experience">
      <div className="experience-copy">
        <span className="eyebrow">
          <Box size={16} />
          {c.modelEyebrow}
        </span>
        <h2>
          {lang === "ar" ? (
            <>
              غيّر زاويتك.
              <br />
              <span>اكتشف بُعدًا آخر.</span>
            </>
          ) : (
            <>
              A new angle.
              <br />
              <span>Another dimension.</span>
            </>
          )}
        </h2>
        <p>{c.modelDescription}</p>
        <span className="model-note">{c.modelNote}</span>
        <span className="model-coordinate" dir="ltr">
          STUDY — 001 / FORM & SPACE
        </span>
      </div>
      <div className="model-stage">
        <div className="model-grid" />
        <span className="model-axis axis-x" aria-hidden="true">
          X
        </span>
        <span className="model-axis axis-y" aria-hidden="true">
          Y
        </span>
        <div
          ref={mount}
          className="model-canvas"
          tabIndex={0}
          role="img"
          aria-label={`${c.modelDescription} ${lang === "ar" ? "استخدم السهمين الأيمن والأيسر للتدوير." : "Use left and right arrow keys to rotate."}`}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              controlsRef.current?.rotate(e.key === "ArrowLeft" ? -0.15 : 0.15);
            }
          }}
        />
        {status !== "ready" && (
          <div className="model-fallback" aria-hidden="true">
            <div className="css-building">
              <i />
              <i />
              <i />
            </div>
            <span>
              {status === "fallback"
                ? lang === "ar"
                  ? "دراسة حجمية · عرض بديل"
                  : "Massing study · Alternative view"
                : "3D / FORM STUDY"}
            </span>
          </div>
        )}
        <div className="model-toolbar">
          <span>
            <Move size={14} />
            {c.rotate}
          </span>
          <div>
            <button
              title={
                paused
                  ? lang === "ar"
                    ? "تشغيل الدوران"
                    : "Play rotation"
                  : lang === "ar"
                    ? "إيقاف الدوران"
                    : "Pause rotation"
              }
              aria-label={paused ? "Play rotation" : "Pause rotation"}
              onClick={() => {
                setPaused(!paused);
                controlsRef.current?.pause(!paused);
              }}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button
              aria-label={c.resetView}
              title={c.resetView}
              onClick={() => controlsRef.current?.reset()}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

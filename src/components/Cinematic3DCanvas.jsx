import { useEffect, useRef } from "react";
import * as THREE from "three";
import { projects, freelanceProjects, profile } from "../data/resumeData";

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function createLuxuryPlateTexture(number, title, subtitle, isFreelance) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 112;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "rgba(8, 12, 20, 0.92)";
  drawRoundedRect(ctx, 8, 8, canvas.width - 16, canvas.height - 16, 20);
  ctx.fill();

  ctx.strokeStyle = isFreelance ? "rgba(56, 189, 248, 0.45)" : "rgba(229, 184, 105, 0.48)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = isFreelance ? "#38BDF8" : "#E5B869";
  drawRoundedRect(ctx, 22, 24, 94, 64, 14);
  ctx.fill();

  ctx.fillStyle = "#05070B";
  ctx.font = "700 25px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(number, 69, 57);

  ctx.fillStyle = "#F4F1EA";
  ctx.font = "700 29px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "left";
  const clipped = title.length > 23 ? `${title.slice(0, 22)}…` : title;
  ctx.fillText(clipped, 134, 44);

  ctx.fillStyle = "#A3B1C6";
  ctx.font = "500 19px 'Plus Jakarta Sans', sans-serif";
  const clippedSub = subtitle.length > 38 ? `${subtitle.slice(0, 37)}…` : subtitle;
  ctx.fillText(clippedSub, 134, 79);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export default function Cinematic3DCanvas({
  darkMode,
  scrollProgressRef,
  activeCoreIndex,
  activeFreelanceIndex,
  onSelectCoreProject,
  onSelectFreelanceProject,
  onHoverProject,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    darkMode,
    activeCoreIndex,
    activeFreelanceIndex,
  });

  useEffect(() => {
    stateRef.current = { darkMode, activeCoreIndex, activeFreelanceIndex };
  }, [darkMode, activeCoreIndex, activeFreelanceIndex]);

  const callbacksRef = useRef({
    onSelectCoreProject,
    onSelectFreelanceProject,
    onHoverProject,
  });

  useEffect(() => {
    callbacksRef.current = {
      onSelectCoreProject,
      onSelectFreelanceProject,
      onHoverProject,
    };
  }, [onSelectCoreProject, onSelectFreelanceProject, onHoverProject]);

  const themeRefs = useRef(null);

  useEffect(() => {
    if (!themeRefs.current) return;
    const { scene, fog, ambient, haloMats } = themeRefs.current;
    if (darkMode) {
      scene.background = new THREE.Color(0x05070b);
      fog.color.setHex(0x05070b);
      ambient.intensity = 0.9;
      haloMats.forEach((m) => (m.opacity = 0.22));
    } else {
      scene.background = new THREE.Color(0xf6f3ec);
      fog.color.setHex(0xf6f3ec);
      ambient.intensity = 1.35;
      haloMats.forEach((m) => (m.opacity = 0.16));
    }
  }, [darkMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const getViewportMode = (w) => {
      if (w < 640) return "mobile";
      if (w < 1024) return "tablet";
      return "desktop";
    };

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let viewportMode = getViewportMode(width);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialBg = stateRef.current.darkMode ? 0x05070b : 0xf6f3ec;
    scene.background = new THREE.Color(initialBg);
    const fog = new THREE.FogExp2(initialBg, 0.024);
    scene.fog = fog;

    const getFov = (mode) => (mode === "mobile" ? 54 : mode === "tablet" ? 48 : 42);
    const camera = new THREE.PerspectiveCamera(getFov(viewportMode), width / height, 0.1, 220);

    // Midnight Obsidian + Champagne Gold + Arctic Cyan Cinema Lighting
    const ambient = new THREE.AmbientLight(0xf6efe2, stateRef.current.darkMode ? 0.9 : 1.35);
    scene.add(ambient);

    const goldKey = new THREE.PointLight(0xe5b869, 32, 60);
    goldKey.position.set(4, 4.5, 4);
    scene.add(goldKey);

    const cyanRim = new THREE.PointLight(0x38bdf8, 22, 60);
    cyanRim.position.set(-5, 2.5, -16);
    scene.add(cyanRim);

    const overhead = new THREE.DirectionalLight(0xfff8ed, 1.0);
    overhead.position.set(2, 14, 10);
    scene.add(overhead);

    const disposables = [];
    const haloMats = [];
    const textureLoader = new THREE.TextureLoader();

    // Subtle Stage Floor Halos (Zero noisy grids)
    [-1.5, -22, -44, -68, -90, -112].forEach((zPos, i) => {
      const ringGeo = new THREE.RingGeometry(2.5, 2.56, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xe5b869 : 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: stateRef.current.darkMode ? 0.22 : 0.16,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, -2.45, zPos);
      scene.add(ring);
      disposables.push(ringGeo, ringMat);
      haloMats.push(ringMat);
    });

    // =====================================================
    // ACT I: HERO 3D CINEMA VIDEO MONOLITH (z = -1.5)
    // =====================================================
    const heroStage = new THREE.Group();
    heroStage.position.set(0, 0.05, -1.5);
    scene.add(heroStage);

    const chassisGeo = new THREE.BoxGeometry(3.15, 4.05, 0.16);
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x0d121c,
      metalness: 0.78,
      roughness: 0.24,
    });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    heroStage.add(chassis);

    const goldRimGeo = new THREE.BoxGeometry(3.24, 4.14, 0.08);
    const goldRimMat = new THREE.MeshBasicMaterial({
      color: 0xe5b869,
      transparent: true,
      opacity: 0.38,
    });
    const goldRim = new THREE.Mesh(goldRimGeo, goldRimMat);
    goldRim.position.z = -0.07;
    heroStage.add(goldRim);

    const videoEl = document.createElement("video");
    videoEl.src = "./images/video_9.mp4";
    videoEl.loop = true;
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.crossOrigin = "anonymous";
    videoEl.play().catch(() => {});

    const videoTex = new THREE.VideoTexture(videoEl);
    videoTex.colorSpace = THREE.SRGBColorSpace;
    disposables.push(videoTex);

    const heroScreenGeo = new THREE.PlaneGeometry(2.92, 3.82);
    const heroScreenMat = new THREE.MeshBasicMaterial({ map: videoTex, color: 0xffffff });
    textureLoader.load(profile.images.studioDesigner, (fallbackTex) => {
      fallbackTex.colorSpace = THREE.SRGBColorSpace;
      disposables.push(fallbackTex);
      if (videoEl.readyState < 2) {
        heroScreenMat.map = fallbackTex;
        heroScreenMat.needsUpdate = true;
        videoEl.addEventListener(
          "canplay",
          () => {
            heroScreenMat.map = videoTex;
            heroScreenMat.needsUpdate = true;
          },
          { once: true }
        );
      }
    });
    const heroScreen = new THREE.Mesh(heroScreenGeo, heroScreenMat);
    heroScreen.position.z = 0.095;
    heroStage.add(heroScreen);

    const halo1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.022, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xe5b869, transparent: true, opacity: 0.45 })
    );
    halo1.rotation.x = 0.52;

    const halo2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.016, 12, 100),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.36 })
    );
    halo2.rotation.y = 0.65;
    heroStage.add(halo1, halo2);

    disposables.push(
      chassisGeo,
      chassisMat,
      goldRimGeo,
      goldRimMat,
      heroScreenGeo,
      heroScreenMat,
      halo1.geometry,
      halo1.material,
      halo2.geometry,
      halo2.material
    );

    // =====================================================
    // ACT II: CAREER MONOLITHS (z = -22)
    // =====================================================
    const careerGroup = new THREE.Group();
    careerGroup.position.set(0, 0.05, -22);
    scene.add(careerGroup);

    const pillarA = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 3.0, 0.18),
      new THREE.MeshStandardMaterial({
        color: 0x111927,
        metalness: 0.72,
        roughness: 0.25,
        emissive: 0x261c0b,
      })
    );
    pillarA.position.set(-1.15, 0.2, 0.45);
    pillarA.rotation.y = 0.22;

    const pillarB = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 2.55, 0.18),
      new THREE.MeshStandardMaterial({
        color: 0x0f1a24,
        metalness: 0.72,
        roughness: 0.25,
        emissive: 0x092433,
      })
    );
    pillarB.position.set(1.15, -0.05, -0.45);
    pillarB.rotation.y = -0.22;

    const careerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.024, 14, 90),
      new THREE.MeshBasicMaterial({ color: 0xe5b869, transparent: true, opacity: 0.35 })
    );
    careerRing.rotation.x = 1.1;
    careerGroup.add(pillarA, pillarB, careerRing);
    disposables.push(
      pillarA.geometry,
      pillarA.material,
      pillarB.geometry,
      pillarB.material,
      careerRing.geometry,
      careerRing.material
    );

    // =====================================================
    // ACT III: ANAMORPHIC GYROSCOPE & 14 AI NODES (z = -44)
    // =====================================================
    const arsenalGroup = new THREE.Group();
    arsenalGroup.position.set(0, 0.1, -44);
    scene.add(arsenalGroup);

    const gyro1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.032, 16, 90),
      new THREE.MeshBasicMaterial({ color: 0xe5b869, transparent: true, opacity: 0.62 })
    );
    const gyro2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.25, 0.024, 16, 90),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
    );
    const gyroCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.64, 0),
      new THREE.MeshStandardMaterial({
        color: 0xe5b869,
        emissive: 0x3b290a,
        metalness: 0.85,
        roughness: 0.18,
      })
    );
    arsenalGroup.add(gyro1, gyro2, gyroCore);
    disposables.push(
      gyro1.geometry,
      gyro1.material,
      gyro2.geometry,
      gyro2.material,
      gyroCore.geometry,
      gyroCore.material
    );

    const aiNodes = [];
    const nodeGeo = new THREE.OctahedronGeometry(0.14, 0);
    disposables.push(nodeGeo);
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xe5b869 : 0x38bdf8,
        emissive: i % 2 === 0 ? 0x3b290a : 0x0a2b3b,
        metalness: 0.72,
        roughness: 0.22,
      });
      const node = new THREE.Mesh(nodeGeo, mat);
      node.userData = {
        angle: (i / 14) * Math.PI * 2,
        radius: 2.25 + (i % 3) * 0.42,
        yOffset: ((i % 4) - 1.5) * 0.46,
      };
      arsenalGroup.add(node);
      aiNodes.push(node);
      disposables.push(mat);
    }

    // =====================================================
    // ACT IV & ACT V: INTERACTIVE CURVED 3D CINEMA ARCS
    // =====================================================
    const hitMeshes = [];

    function buildCurvedStage(items, zCenter, type) {
      const isFreelance = type === "freelance";
      const stageGroup = new THREE.Group();
      stageGroup.position.set(0, 0.1, zCenter);
      scene.add(stageGroup);

      const cards = items.map((item, idx) => {
        const card = new THREE.Group();

        const frameGeo = new THREE.BoxGeometry(3.48, 2.16, 0.14);
        const frameMat = new THREE.MeshStandardMaterial({
          color: 0x0d121c,
          metalness: 0.78,
          roughness: 0.24,
        });
        const frame = new THREE.Mesh(frameGeo, frameMat);
        frame.userData = { type, index: idx, project: item };
        card.add(frame);
        hitMeshes.push(frame);

        const barGeo = new THREE.BoxGeometry(3.26, 0.048, 0.16);
        const barMat = new THREE.MeshBasicMaterial({
          color: isFreelance ? 0x38bdf8 : 0xe5b869,
        });
        const bar = new THREE.Mesh(barGeo, barMat);
        bar.position.set(0, 1.03, 0.01);
        card.add(bar);

        const screenGeo = new THREE.PlaneGeometry(3.24, 1.9);
        const screenMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        textureLoader.load(item.image, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          screenMat.map = tex;
          screenMat.needsUpdate = true;
          disposables.push(tex);
        });
        const screen = new THREE.Mesh(screenGeo, screenMat);
        screen.position.set(0, -0.02, 0.078);
        screen.userData = { type, index: idx, project: item };
        card.add(screen);
        hitMeshes.push(screen);

        const plateTex = createLuxuryPlateTexture(item.number, item.title, item.subtitle, isFreelance);
        const plateGeo = new THREE.PlaneGeometry(2.9, 0.43);
        const plateMat = new THREE.MeshBasicMaterial({ map: plateTex, transparent: true });
        const plate = new THREE.Mesh(plateGeo, plateMat);
        plate.position.set(0, -1.36, 0.085);
        plate.userData = { type, index: idx, project: item };
        card.add(plate);
        hitMeshes.push(plate);

        disposables.push(
          frameGeo,
          frameMat,
          barGeo,
          barMat,
          screenGeo,
          screenMat,
          plateTex,
          plateGeo,
          plateMat
        );

        stageGroup.add(card);
        return {
          group: card,
          frameMat,
          targetPos: new THREE.Vector3(),
          targetRotY: 0,
          targetScale: 1,
        };
      });

      return { stageGroup, cards };
    }

    const coreStage = buildCurvedStage(projects, -68, "core");
    const freelanceStage = buildCurvedStage(freelanceProjects, -90, "freelance");

    // =====================================================
    // ACT VI: FINALE ORBITAL BEACON (z = -112)
    // =====================================================
    const finaleGroup = new THREE.Group();
    finaleGroup.position.set(0, 0.15, -112);
    scene.add(finaleGroup);

    const finaleRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.0, 0.036, 16, 90),
      new THREE.MeshBasicMaterial({ color: 0xe5b869, transparent: true, opacity: 0.6 })
    );
    const finaleRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.025, 16, 90),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
    );
    const finaleCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.68, 0),
      new THREE.MeshStandardMaterial({
        color: 0xe5b869,
        emissive: 0x3b290a,
        metalness: 0.85,
        roughness: 0.18,
      })
    );
    finaleGroup.add(finaleRing, finaleRing2, finaleCore);
    disposables.push(
      finaleRing.geometry,
      finaleRing.material,
      finaleRing2.geometry,
      finaleRing2.material,
      finaleCore.geometry,
      finaleCore.material
    );

    // Subtle Champagne & Cyan Starlight Dust
    const starCount = 520;
    const sPos = new Float32Array(starCount * 3);
    const sCol = new Float32Array(starCount * 3);
    const starPalette = [
      new THREE.Color(0xe5b869),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0xf4f1ea),
    ];
    for (let i = 0; i < starCount; i++) {
      sPos[i * 3] = (Math.random() - 0.5) * 26;
      sPos[i * 3 + 1] = (Math.random() - 0.4) * 11;
      sPos[i * 3 + 2] = 10 - Math.random() * 135;
      const c = starPalette[i % starPalette.length];
      sCol[i * 3] = c.r;
      sCol[i * 3 + 1] = c.g;
      sCol[i * 3 + 2] = c.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(sCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);
    disposables.push(starGeo, starMat);

    themeRefs.current = { scene, fog, ambient, haloMats };

    // Camera Flight Splines (centered around x=0; responsive offset applied per viewport)
    const camPosSpline = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 6.2),   // Act I Hero
      new THREE.Vector3(0, 0.35, -14.2), // Act II Career
      new THREE.Vector3(0, 0.3, -36.5),  // Act III Arsenal
      new THREE.Vector3(0, 0.25, -59.5), // Act IV Core Showreel
      new THREE.Vector3(0, 0.25, -81.5), // Act V Freelance Showreel
      new THREE.Vector3(0, 0.45, -104.0), // Act VI Finale
    ]);

    const camLookSpline = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.05, -1.5),
      new THREE.Vector3(0, 0.05, -22.0),
      new THREE.Vector3(0, 0.1, -44.0),
      new THREE.Vector3(0, 0.1, -68.0),
      new THREE.Vector3(0, 0.1, -90.0),
      new THREE.Vector3(0, 0.15, -112.0),
    ]);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);
    let pX = 0;
    let pY = 0;
    let hoveredHit = null;

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pX = pointerNdc.x * 0.35;
      pY = pointerNdc.y * 0.2;
    };

    const onClick = (e) => {
      if (e.target !== renderer.domElement) return;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const { type, index } = hits[0].object.userData;
        if (type === "core") {
          callbacksRef.current.onSelectCoreProject?.(index);
        } else if (type === "freelance") {
          callbacksRef.current.onSelectFreelanceProject?.(index);
        }
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    renderer.domElement.addEventListener("click", onClick);

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      viewportMode = getViewportMode(width);
      camera.fov = getFov(viewportMode);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let smoothScroll = scrollProgressRef.current || 0;
    const clock = new THREE.Clock();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = 0;

    const updateArc = (stage, activeIdx, matchType, elapsed) => {
      const radius = 3.8;
      stage.cards.forEach((c, i) => {
        const offset = i - activeIdx;
        const angle = offset * 0.62;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius - radius;
        const isActive = i === activeIdx;
        const isHover = hoveredHit?.type === matchType && hoveredHit?.index === i;
        const bob = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4 + i) * 0.05;

        c.targetPos.set(x, bob + (isActive ? 0.1 : 0), z + (isActive ? 1.1 : -0.45));
        c.targetRotY = -angle * 0.68;
        c.targetScale = isActive ? 1.08 : isHover ? 0.96 : 0.8;

        c.group.position.lerp(c.targetPos, 0.09);
        c.group.rotation.y = THREE.MathUtils.lerp(c.group.rotation.y, c.targetRotY, 0.09);
        const s = THREE.MathUtils.lerp(c.group.scale.x, c.targetScale, 0.1);
        c.group.scale.setScalar(s);
        c.frameMat.emissive.setHex(isActive ? 0x261d0a : isHover ? 0x0b2230 : 0x000000);
      });
    };

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const targetScroll = THREE.MathUtils.clamp(scrollProgressRef.current || 0, 0, 1);
      smoothScroll = THREE.MathUtils.lerp(smoothScroll, targetScroll, 0.08);

      const basePos = camPosSpline.getPointAt(smoothScroll);
      const baseLook = camLookSpline.getPointAt(smoothScroll);

      // Responsive Framing:
      // Desktop -> shift camera/look left so 3D centerpiece frames cleanly on Right 52%
      // Tablet/Mobile -> center X=0 and shift look slightly down so 3D frames in Upper 42% above card!
      const xCamShift = viewportMode === "desktop" ? -1.85 : 0;
      const xLookShift = viewportMode === "desktop" ? -1.65 : 0;
      const yLookShift = viewportMode === "mobile" ? -1.35 : viewportMode === "tablet" ? -1.0 : 0;
      const zPullback = viewportMode === "mobile" ? 2.6 : viewportMode === "tablet" ? 1.3 : 0;

      camera.position.set(
        basePos.x + xCamShift + pX * 0.75,
        basePos.y + pY * 0.45,
        basePos.z + zPullback
      );
      camera.lookAt(
        baseLook.x + xLookShift + pX * 0.3,
        baseLook.y + yLookShift + pY * 0.2,
        baseLook.z
      );

      goldKey.position.set(camera.position.x + 4, camera.position.y + 4, camera.position.z - 3);
      cyanRim.position.set(camera.position.x - 4, camera.position.y + 1, camera.position.z - 7);

      // Subtle motion
      heroStage.rotation.y = -0.12 + smoothScroll * 0.9;

      if (!prefersReducedMotion) {
        halo1.rotation.z += dt * 0.22;
        halo2.rotation.x += dt * 0.16;

        pillarA.position.y = 0.2 + Math.sin(elapsed * 0.85) * 0.08;
        pillarB.position.y = -0.05 + Math.cos(elapsed * 0.85) * 0.08;
        careerRing.rotation.z -= dt * 0.18;

        gyro1.rotation.y += dt * 0.38;
        gyro1.rotation.x += dt * 0.15;
        gyro2.rotation.x -= dt * 0.32;
        gyroCore.rotation.y -= dt * 0.45;
        aiNodes.forEach((n) => {
          const { angle, radius, yOffset } = n.userData;
          const a = angle + elapsed * 0.4;
          n.position.set(
            Math.cos(a) * radius,
            yOffset + Math.sin(elapsed + angle) * 0.12,
            Math.sin(a) * radius
          );
        });

        finaleRing.rotation.y += dt * 0.42;
        finaleRing.rotation.x = 0.48 + Math.sin(elapsed * 0.6) * 0.14;
        finaleRing2.rotation.x -= dt * 0.48;
        finaleCore.rotation.y -= dt * 0.55;
      }

      updateArc(coreStage, stateRef.current.activeCoreIndex, "core", elapsed);
      updateArc(freelanceStage, stateRef.current.activeFreelanceIndex, "freelance", elapsed);

      // Raycast hover detection
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const nextHit = hits.length > 0 ? hits[0].object.userData : null;
      if (
        nextHit?.type !== hoveredHit?.type ||
        nextHit?.index !== hoveredHit?.index
      ) {
        hoveredHit = nextHit;
        renderer.domElement.style.cursor = nextHit ? "pointer" : "default";
        callbacksRef.current.onHoverProject?.(nextHit ? nextHit.project : null);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("click", onClick);
      videoEl.pause();
      videoEl.removeAttribute("src");
      videoEl.load();
      disposables.forEach((d) => d.dispose && d.dispose());
      renderer.dispose();
      themeRefs.current = null;
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 w-screen h-[100dvh]"
      aria-label="Cinematic 3D Portfolio Stage"
    />
  );
}

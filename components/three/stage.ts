import * as THREE from "three";
import { PhoneScreen } from "./screen";
import {
  C,
  dayTile,
  dayTiles,
  heartShape,
  lettering,
  puff,
  roundedRect,
  setDetail,
  tagShape,
  tailShape,
  triangleShape,
} from "./shapes";

/**
 * The whole 3D show, in plain three.js.
 *
 * One fixed, transparent canvas covers the viewport. The camera is set so that
 * 100 CSS pixels = 1 world unit at z 0, so any object can sit exactly on any
 * HTML element marked with data-anchor="...". That is how the props leave the
 * phone and land in their feature sections.
 */

export type Quality = "high" | "lite";

const PX = 100;
const FOV = 26;
/** The hero slot is this many units tall before scaling. */
const SLOT_UNITS = 10;
const FLOOR_Y = -3.3;
/** The moment the still image was shot, so the live scene picks up from it. */
const HERO_TIME = 2.9;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};
const lerp = THREE.MathUtils.lerp;

type Prop = {
  name: string;
  group: THREE.Group;
  /** orbit: start angle, height, size */
  angle: number;
  y: number;
  size: number;
  /** which side of the screen it waits on before landing */
  side: 1 | -1;
  waitY: number;
  /** resting pose once landed */
  rest: [number, number, number];
  pos: THREE.Vector3;
  scale: number;
  placed: boolean;
};

/** Where an anchor sits on the page (not the screen). */
type Spot = { left: number; top: number; width: number; height: number };

export class Stage {
  readonly root = new THREE.Group();
  private phone = new THREE.Group();
  private phoneSpin = new THREE.Group();
  private mirror = new THREE.Group();
  private floorGlow: THREE.Mesh;
  private halo: THREE.Mesh;
  private screen = new PhoneScreen();
  private props: Prop[] = [];
  private key: THREE.DirectionalLight;
  private floorUniform = { value: 0 };
  private fadeUniform = { value: 1 };
  private tilt = new THREE.Vector2();
  private tiltTarget = new THREE.Vector2();
  private spots = new Map<string, Spot>();
  private measuredAt = 0;
  private env?: THREE.WebGLRenderTarget;
  private time: number;
  private frozen: boolean;
  private tmp = new THREE.Vector3();
  private tmp2 = new THREE.Vector3();

  constructor(
    private quality: Quality,
    opts: { time?: number; frozen?: boolean } = {},
  ) {
    this.time = opts.time ?? HERO_TIME;
    this.frozen = opts.frozen ?? false;

    this.halo = this.glow(C.lime, 9.5, 10.5, 0.3);
    this.halo.position.z = -1.6;
    this.floorGlow = this.glow(C.lime, 8.4, 2.1, 0.34);
    this.phone.add(this.halo, this.floorGlow);
    this.root.add(this.phone);

    // lights: warm key with real shadows, hot coral rim from behind
    this.key = new THREE.DirectionalLight("#fff4e0", 2.7);
    this.key.castShadow = true;
    const map = quality === "high" ? 2048 : 1024;
    this.key.shadow.mapSize.set(map, map);
    this.key.shadow.bias = -0.0006;
    this.key.shadow.normalBias = 0.02;
    this.key.shadow.radius = 5;
    const rim = new THREE.DirectionalLight(C.coral, 4.2);
    rim.position.set(7, 2.5, -6);
    const rim2 = new THREE.DirectionalLight(C.coral, 1.6);
    rim2.position.set(-7, -1, -5);
    this.root.add(this.key, this.key.target, rim, rim2);
  }

  /* ---------------------------------------------------------------- build */

  /** Builds one object at a time and lets the browser breathe in between. */
  async build(breathe: () => Promise<void>) {
    setDetail(this.quality === "high" ? 1 : 0.55);
    const jobs = [
      () => this.buildPhone(),
      () => this.addProp("chat", this.buildBubble(), { angle: 2.5, y: 2.35, size: 0.92, side: 1, waitY: 0.16, rest: [0.06, -0.32, 0.05] }),
      () => this.addProp("calendar", this.buildCalendar(), { angle: 0.35, y: 0.85, size: 0.95, side: 1, waitY: -0.2, rest: [0.12, -0.4, 0.06] }),
      () => this.addProp("tag", this.buildTag(), { angle: 3.1, y: -0.75, size: 0.82, side: -1, waitY: 0.2, rest: [0.08, 0.38, -0.18] }),
      () => this.addProp("play", this.buildPlay(), { angle: 5.1, y: -1.75, size: 0.78, side: -1, waitY: -0.24, rest: [0.1, 0.42, 0] }),
      () => this.addProp("heart", this.buildHeart(), { angle: 5.0, y: 3.35, size: 0.72, side: 1, waitY: 0.34, rest: [0.04, -0.35, -0.1] }),
    ];
    for (const job of jobs) {
      job();
      await breathe();
    }
  }

  private clay(color: string) {
    if (this.quality === "lite") {
      return new THREE.MeshStandardMaterial({ color, roughness: 0.46, metalness: 0 });
    }
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.5,
      clearcoat: 0.55,
      clearcoatRoughness: 0.38,
      sheen: 0.25,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color(C.cream),
    });
  }

  private mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  private addProp(
    name: string,
    inner: THREE.Group,
    o: Pick<Prop, "angle" | "y" | "size" | "side" | "waitY" | "rest">,
  ) {
    const group = new THREE.Group();
    group.add(inner);
    this.root.add(group);
    this.props.push({ name, group, ...o, pos: new THREE.Vector3(), scale: 1, placed: false });
  }

  private buildPhone() {
    const black =
      this.quality === "lite"
        ? new THREE.MeshStandardMaterial({ color: "#08080b", roughness: 0.14, metalness: 0.25 })
        : new THREE.MeshPhysicalMaterial({
            color: "#08080b",
            roughness: 0.16,
            metalness: 0.25,
            clearcoat: 1,
            clearcoatRoughness: 0.06,
          });
    const frame = new THREE.MeshStandardMaterial({ color: "#15151b", roughness: 0.22, metalness: 0.9 });
    const bodyGeo = puff(roundedRect(3.02, 6.24, 0.56), 0.16, 0.11, 8, 24);
    const body = this.mesh(bodyGeo, black);

    const screenGeo = new THREE.ShapeGeometry(roundedRect(2.74, 5.96, 0.44), 24);
    const uv = screenGeo.attributes.uv as THREE.BufferAttribute;
    const p = screenGeo.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 2.74 + 0.5, p.getY(i) / 5.96 + 0.5);
    const screenMat = new THREE.MeshBasicMaterial({ map: this.screen.texture, toneMapped: false });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.z = 0.194;

    // only the reflections of a sheet of glass, laid over the screen
    const glass = new THREE.Mesh(
      screenGeo,
      new THREE.MeshStandardMaterial({
        color: "#000",
        roughness: 0.12,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    glass.material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <lights_fragment_end>",
        "#include <lights_fragment_end>\nreflectedLight.directSpecular = vec3(0.0);",
      );
    };
    glass.position.z = 0.199;

    const back = new THREE.Group();
    back.rotation.y = Math.PI;
    back.position.z = -0.17;
    const bump = this.mesh(puff(roundedRect(1.12, 1.12, 0.34), 0.06, 0.05, 4), black, 0.74, 2.3, 0.06);
    back.add(bump);
    const lensGeo = new THREE.CylinderGeometry(0.2, 0.22, 0.1, 28);
    lensGeo.rotateX(Math.PI / 2);
    for (const [x, y] of [
      [0.54, 2.5],
      [0.94, 2.1],
    ]) {
      back.add(this.mesh(lensGeo, frame, x, y, 0.16));
      const eye = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), black);
      eye.position.set(x, y, 0.212);
      back.add(eye);
    }
    const flash = new THREE.Mesh(
      new THREE.CircleGeometry(0.07, 18),
      new THREE.MeshBasicMaterial({ color: C.cream }),
    );
    flash.position.set(0.94, 2.5, 0.15);
    back.add(flash);
    const logo = new THREE.Mesh(
      lettering("Raket", 1.9, 0.02),
      new THREE.MeshBasicMaterial({ color: C.lime, toneMapped: false }),
    );
    logo.position.set(0, -0.1, 0.02);
    back.add(logo);

    const btn = puff(roundedRect(0.1, 0.7, 0.05), 0.05, 0.03, 2, 6);
    const buttons = [
      this.mesh(btn, frame, 1.5, 0.9, 0),
      this.mesh(btn, frame, -1.5, 1.2, 0),
      this.mesh(btn, frame, -1.5, 0.35, 0),
    ];

    const light = new THREE.PointLight(C.lime, 17, 9, 1.8);
    light.position.set(0, 0.3, 1.9);

    this.phoneSpin.add(body, screen, glass, back, ...buttons, light);
    this.phone.add(this.phoneSpin);

    // Floor reflection: the same phone upside down, fading with depth.
    const fadeBody = this.fading(
      new THREE.MeshStandardMaterial({ color: "#08080b", roughness: 0.3, metalness: 0.4 }),
    );
    const fadeScreen = this.fading(
      new THREE.MeshBasicMaterial({ map: this.screen.texture, toneMapped: false }),
    );
    const mirrorSpin = new THREE.Group();
    const mScreen = new THREE.Mesh(screenGeo, fadeScreen);
    mScreen.position.z = 0.194;
    mirrorSpin.add(new THREE.Mesh(bodyGeo, fadeBody), mScreen);
    this.mirror.add(mirrorSpin);
    this.mirror.scale.y = -1;
    this.mirror.position.y = FLOOR_Y * 2;
    this.phone.add(this.mirror);
  }

  private fading<T extends THREE.Material>(mat: T) {
    mat.transparent = true;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uFloor = this.floorUniform;
      shader.uniforms.uFade = this.fadeUniform;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying float vWY;")
        .replace(
          "#include <project_vertex>",
          "#include <project_vertex>\nvWY = (modelMatrix * vec4(transformed, 1.0)).y;",
        );
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vWY;\nuniform float uFloor;\nuniform float uFade;")
        .replace(
          "#include <dithering_fragment>",
          "#include <dithering_fragment>\nfloat k = 1.0 - clamp((uFloor - vWY) / uFade, 0.0, 1.0);\ngl_FragColor.a *= 0.34 * k * k * step(vWY, uFloor);",
        );
    };
    return mat;
  }

  private glow(color: string, w: number, h: number, strength: number) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const v = Math.round(255 * Math.pow(1 - t, 2.2));
      g.addColorStop(t, `rgb(${v},${v},${v})`);
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color,
        alphaMap: new THREE.CanvasTexture(c),
        transparent: true,
        opacity: strength,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    m.renderOrder = -1;
    return m;
  }

  private buildBubble() {
    const g = new THREE.Group();
    const lime = this.clay(C.lime);
    g.add(this.mesh(puff(roundedRect(2.2, 1.3, 0.5), 0.24, 0.18, 8), lime, 0, 0.1, 0));
    g.add(this.mesh(puff(tailShape(), 0.06, 0.13, 8, 12, true), lime, 0, -0.06, 0));
    g.add(this.mesh(lettering("HM?", 1.5, 0.08), this.clay(C.ink), 0, 0.1, 0.28));
    return g;
  }

  private buildCalendar() {
    const g = new THREE.Group();
    g.add(this.mesh(puff(roundedRect(1.8, 1.8, 0.34), 0.28, 0.14, 8), this.clay(C.lime)));
    g.add(this.mesh(puff(roundedRect(1.82, 0.56, 0.24), 0.34, 0.14, 6), this.clay(C.coral), 0, 0.66, 0.01));
    const ring = new THREE.CapsuleGeometry(0.075, 0.26, 6, 14);
    const cream = this.clay(C.cream);
    g.add(this.mesh(ring, cream, -0.45, 0.95, 0.04), this.mesh(ring, cream, 0.45, 0.95, 0.04));
    g.add(this.mesh(lettering("30", 0.62, 0.05), cream, 0, 0.64, 0.3));
    g.add(this.mesh(dayTiles(6), this.clay(C.ink), 0, 0, 0.28));
    g.add(this.mesh(dayTile(6), this.clay(C.coral), 0, 0, 0.32));
    return g;
  }

  private buildTag() {
    const g = new THREE.Group();
    g.add(this.mesh(puff(tagShape(), 0.16, 0.09, 6, 22), this.clay(C.coral)));
    g.add(this.mesh(lettering("₱", 0.92, 0.1), this.clay(C.cream), 0, -0.22, 0.15));
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.62, -0.2),
      new THREE.Vector3(0.04, 0.72, 0.2),
      new THREE.Vector3(0.1, 1.15, 0.26),
      new THREE.Vector3(0.42, 1.5, 0.05),
      new THREE.Vector3(0.3, 1.72, -0.12),
      new THREE.Vector3(-0.02, 1.42, -0.24),
      new THREE.Vector3(-0.04, 0.9, -0.26),
    ]);
    g.add(this.mesh(new THREE.TubeGeometry(curve, 48, 0.045, 10, true), this.clay(C.cream)));
    g.children.forEach((m) => (m.position.y -= 0.28));
    return g;
  }

  private buildPlay() {
    const g = new THREE.Group();
    g.add(this.mesh(puff(roundedRect(1.9, 1.5, 0.52), 0.3, 0.2, 8), this.clay(C.lime)));
    g.add(this.mesh(puff(triangleShape(0.5), 0.1, 0.06, 4, 8), this.clay(C.ink), -0.04, 0, 0.36));
    return g;
  }

  private buildHeart() {
    const g = new THREE.Group();
    g.add(this.mesh(puff(heartShape(0.84), 0.06, 0.25, 10, 22, true), this.clay(C.coral)));
    return g;
  }

  /* -------------------------------------------------------------- lifecycle */

  /** Soft studio lighting, painted in code so there is no HDR file to download. */
  light(gl: THREE.WebGLRenderer, scene: THREE.Scene) {
    const studio = new THREE.Scene();
    studio.background = new THREE.Color("#050507");
    const panel = (color: string, power: number, w: number, h: number, at: [number, number, number]) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(color).multiplyScalar(power),
          side: THREE.DoubleSide,
        }),
      );
      m.position.set(...at);
      m.lookAt(0, 0, 0);
      studio.add(m);
    };
    panel("#fff6ea", 5, 5, 3, [-4, 6, 4]);
    panel("#fff6ea", 2.2, 1.2, 8, [-7, 1, 2]);
    panel("#ffffff", 1.1, 8, 4, [0, 1, 9]);
    panel(C.coral, 9, 1.4, 8, [7, 1, -3]);
    panel(C.coral, 3.5, 2, 4, [-6, -2, -5]);
    panel(C.lime, 1.8, 8, 3, [0, -6, 2]);
    const pmrem = new THREE.PMREMGenerator(gl);
    this.env = pmrem.fromScene(studio, 0.03);
    pmrem.dispose();
    scene.environment = this.env.texture;
    scene.environmentIntensity = 1.05;
  }

  resize(camera: THREE.PerspectiveCamera, w: number, h: number) {
    const hw = h / PX;
    camera.fov = FOV;
    camera.aspect = w / h;
    const d = hw / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    camera.position.set(0, 0, d);
    camera.near = Math.max(0.1, d - 14);
    camera.far = d + 14;
    camera.updateProjectionMatrix();

    this.key.position.set(-5, 8, 9);
    const s = this.key.shadow.camera;
    const halfW = w / PX / 2 + 2;
    const halfH = hw / 2 + 3;
    s.left = -halfW;
    s.right = halfW;
    s.top = halfH;
    s.bottom = -halfH;
    s.near = 0.5;
    s.far = 30;
    s.updateProjectionMatrix();

    this.measure();
  }

  /** Reading layout is slow, so do it rarely and work from scroll after that. */
  measure() {
    this.measuredAt = performance.now();
    this.spots.clear();
    document.querySelectorAll("[data-anchor]").forEach((el) => {
      const r = el.getBoundingClientRect();
      this.spots.set(el.getAttribute("data-anchor")!, {
        left: r.left,
        top: r.top + window.scrollY,
        width: r.width,
        height: r.height,
      });
    });
  }

  setTilt(x: number, y: number) {
    this.tiltTarget.set(x, y);
  }

  setShadows(on: boolean) {
    this.key.castShadow = on;
  }

  private rect(name: string) {
    const s = this.spots.get(name);
    if (!s) return undefined;
    const top = s.top - window.scrollY;
    return { left: s.left, top, width: s.width, height: s.height, bottom: top + s.height };
  }

  update(dt: number, w: number, h: number) {
    const step = Math.min(dt, 0.05);
    if (!this.frozen) this.time += step;
    const t = this.time;
    if (performance.now() - this.measuredAt > 1500) this.measure();
    const toX = (px: number) => (px - w / 2) / PX;
    const toY = (py: number) => (h / 2 - py) / PX;

    this.tilt.lerp(this.tiltTarget, 1 - Math.exp(-4 * step));
    this.screen.update(t);

    const hero = this.rect("hero");
    const heroOn = !!hero && hero.bottom > -h * 0.25;
    const S = hero ? hero.height / PX / SLOT_UNITS : 1;

    /* phone ------------------------------------------------------------- */
    const captions = this.rect("captions");
    this.phone.visible = heroOn || (!!captions && captions.top < h * 1.3 && captions.bottom > -h * 0.3);
    if (heroOn && hero) {
      this.phone.position.set(toX(hero.left + hero.width / 2), toY(hero.top + hero.height / 2) + 0.55 * S, 0);
      this.phone.scale.setScalar(S);
      const theta = t * 0.4 - 1.05;
      // slow on the front, quicker round the back
      const yaw = theta - 0.74 * Math.sin(theta) - 0.3;
      this.phoneSpin.rotation.set(
        0.07 + this.tilt.y * 0.14,
        yaw + this.tilt.x * 0.22,
        -0.05 + Math.sin(t * 0.6) * 0.025,
      );
      this.phoneSpin.position.y = 0.16 + Math.sin(t * 0.9) * 0.1;
      this.mirror.visible = this.floorGlow.visible = true;
      this.halo.position.y = 0;
    } else if (captions) {
      this.phone.position.set(
        toX(captions.left + captions.width / 2),
        toY(captions.top + captions.height / 2),
        0,
      );
      this.phone.scale.setScalar(captions.height / PX / 7);
      this.phoneSpin.rotation.set(
        0.04 + this.tilt.y * 0.12,
        -0.36 + Math.sin(t * 0.55) * 0.22 + this.tilt.x * 0.2,
        0.05,
      );
      this.phoneSpin.position.y = Math.sin(t * 0.9) * 0.08;
      this.mirror.visible = this.floorGlow.visible = false;
      this.halo.visible = !this.frozen;
    }
    const mSpin = this.mirror.children[0];
    mSpin.rotation.copy(this.phoneSpin.rotation);
    mSpin.position.copy(this.phoneSpin.position);
    this.floorGlow.position.y = FLOOR_Y - 0.18;
    this.floorGlow.position.z = 0.3;
    this.floorUniform.value = this.phone.position.y + FLOOR_Y * this.phone.scale.y;
    this.fadeUniform.value = 2.3 * this.phone.scale.y;

    /* props ------------------------------------------------------------- */
    const heroEnd = hero ? hero.bottom + window.scrollY : 0;
    const leave = hero ? window.scrollY / (heroEnd * 0.8) : 1;
    const wide = w > 1180;

    this.props.forEach((p, i) => {
      // 1. in orbit
      const a = p.angle + t * 0.2;
      const orbit = this.tmp.set(0, 0, 0);
      if (hero) {
        orbit.set(
          toX(hero.left + hero.width / 2) + Math.cos(a) * 2.8 * S + this.tilt.x * 0.25 * S * Math.sin(a),
          toY(hero.top + hero.height / 2) + (p.y + Math.sin(t * 0.8 + i * 1.7) * 0.18) * S,
          Math.sin(a) * 2.1 * S,
        );
      }
      // 2. broken off, waiting at the edge of the screen
      const out = smooth((leave - i * 0.07) / 0.62);
      const waitX = p.side * (w / PX / 2 + (wide ? 0.05 : 1.6));
      const pos = this.tmp2.set(waitX, p.waitY * (h / PX) + Math.sin(t * 0.7 + i) * 0.12, -0.8);
      pos.lerpVectors(orbit, pos, out);
      let scale = lerp(p.size * S, p.size * (wide ? 0.6 : 0.4), out);

      // 3. landing on its feature
      const r = this.rect(p.name);
      let land = 0;
      if (r) {
        const cy = r.top + r.height / 2;
        land = smooth((h * 1.12 - cy) / (h * 0.58));
        if (!hero && this.frozen) land = 1;
        const ax = toX(r.left + r.width / 2);
        const ay = toY(cy);
        pos.x = lerp(pos.x, ax, land);
        pos.y = lerp(pos.y, ay, land) + Math.sin(land * Math.PI) * 0.9;
        pos.z = lerp(pos.z, 0, land) + Math.sin(land * Math.PI) * 1.2;
        scale = lerp(scale, r.width / PX / 2.75, land);
      }

      const k = p.placed && !this.frozen ? 1 - Math.exp(-13 * step) : 1;
      p.pos.lerp(pos, k);
      p.scale = lerp(p.scale, scale, k);
      p.placed = true;

      const g = p.group;
      g.position.copy(p.pos);
      g.scale.setScalar(p.scale);
      const spin = out * (1 - out) * 4 + Math.sin(land * Math.PI);
      const sway = 1 - land * 0.55;
      g.rotation.set(
        lerp(0.1, p.rest[0], land) + Math.sin(t * 0.8 + i * 2) * 0.16 * sway + this.tilt.y * 0.2,
        lerp(0, p.rest[1], land) + Math.sin(t * 0.65 + i * 1.3) * 0.5 * sway + this.tilt.x * 0.3 + land * Math.PI * 2,
        lerp(Math.sin(i * 2.1) * 0.16, p.rest[2], land) + spin * 0.25 * p.side,
      );
      g.visible = Math.abs(p.pos.y) < h / PX / 2 + 2.5 && (!!hero || !!r);
    });
  }

  dispose() {
    this.env?.dispose();
    this.screen.dispose();
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      }
    });
  }
}

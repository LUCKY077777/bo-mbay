import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom, GodRays, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);
  const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;
  vec4 s1=floor(b1)*2.+1.;
  vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
  m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const VERTEX = `
uniform float uTime;
uniform vec3 uMouse;
uniform float uMouseRadius;
uniform float uScaleFactor;

attribute float aScale;
attribute float aAlpha;
attribute float aSpeed;
attribute float aPhase;
attribute float aDepth;
attribute vec3 aSeed;

varying float vAlpha;
varying float vDepth;
varying vec2 vMotion;
varying vec3 vColor;

${NOISE}

void main() {
  vec3 pos = position;
  float speed = 0.08 + aSpeed * 0.55;
  float t = uTime * speed + aPhase;

  vec3 n = snoise(vec3(pos.xy * 0.35 + aSeed.xy, t * 0.22));
  pos += n * (0.3 + 0.5 * aDepth) * aSeed.z;

  float windX = sin(t * 1.25 + pos.y * 0.7);
  float windY = cos(t * 0.9 + pos.x * 0.55);
  float turb = 0.55 - aDepth * 0.3;
  pos.x += windX * turb;
  pos.y += windY * turb * 0.8;
  pos.y += uTime * 0.035 * (1.0 - aDepth) * (0.4 + aSpeed);

  vec3 dm = pos - uMouse;
  float d = length(dm.xy);
  float force = smoothstep(uMouseRadius, uMouseRadius * 0.22, d);
  pos += vec3(dm.xy, 0.0) * (force * 0.5 / max(d, 0.001));

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(-mvPosition.z, 0.1);
  float size = aScale * (0.9 + (1.0 - aDepth) * 0.55);
  gl_PointSize = size * uScaleFactor / dist;

  vAlpha = aAlpha * (0.35 + 0.65 * (1.0 - aDepth));
  vDepth = aDepth;
  vColor = mix(vec3(1.0, 0.93, 0.80), vec3(1.0, 0.86, 0.62), aDepth * 0.55);

  float mvx = 1.25 * cos(t * 1.25 + pos.y * 0.7) * turb;
  float mvy = -0.9 * sin(t * 0.9 + pos.x * 0.55) * turb * 0.8 + 0.035 * (1.0 - aDepth) * (0.4 + aSpeed);
  vMotion = vec2(mvx, mvy) * (0.6 + aSpeed);

  gl_Position = projectionMatrix * mvPosition;
}
`;

const FRAGMENT = `
precision highp float;

uniform float uTime;

varying float vAlpha;
varying float vDepth;
varying vec2 vMotion;
varying vec3 vColor;

float sprite(vec2 uv) {
  vec2 c = uv - 0.5;
  float d = length(c);
  float core = smoothstep(0.5, 0.08, d);
  float halo = smoothstep(0.5, 0.22, d);
  return core * 0.85 + halo * 0.15;
}

void main() {
  vec2 uv = gl_PointCoord;
  float blur = clamp(length(vMotion) * 0.06, 0.0, 0.42);
  vec2 dir = normalize(vMotion + vec2(0.0001));
  float a = sprite(uv);
  a = max(a, sprite(uv - dir * blur * 0.6));
  a = max(a, sprite(uv - dir * blur * 1.2));
  a = max(a, sprite(uv - dir * blur * 1.9));
  float twinkle = 0.82 + 0.18 * sin(uTime * (1.5 + vDepth * 2.0) + vDepth * 40.0);
  gl_FragColor = vec4(vColor, a * vAlpha * twinkle);
}
`;

const BEAM_VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const BEAM_FRAGMENT = `
precision highp float;
uniform float uTime;
varying vec2 vUv;
void main() {
  float side = smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x);
  float down = smoothstep(0.0, 0.55, vUv.y) * (0.8 + 0.2 * sin(uTime * 0.35 + vUv.y * 7.0 + vUv.x * 3.0));
  float a = side * down * 0.14;
  gl_FragColor = vec4(vec3(1.0, 0.93, 0.78) * 1.5, a);
}
`;

function DustPoints({ mobile }) {
  const { size } = useThree();
  const matRef = useRef();
  const mouse = useRef(new THREE.Vector3(0, 0, 100));
  const mouseTarget = useRef(new THREE.Vector3(0, 0, 100));

  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseTarget.current.set(nx * 8.5, ny * 4.6, -1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const count = mobile ? 2500 : 7000;

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const alphas = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);
    const depths = new Float32Array(count);
    const seeds = new Float32Array(count * 3);
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const x = (rand() * 2 - 1) * 9.2;
      const y = (rand() * 2 - 1) * 4.8;
      const z = -rand() * 7.5 + 0.5;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      scales[i] = 0.016 + rand() * 0.042;
      alphas[i] = 0.25 + rand() * 0.6;
      speeds[i] = 0.15 + rand() * 0.85;
      phases[i] = rand() * Math.PI * 2;
      depths[i] = Math.max(0, Math.min(1, (z + 7) / 7.5));
      seeds[i * 3] = rand() * 10;
      seeds[i * 3 + 1] = rand() * 10;
      seeds[i * 3 + 2] = 0.6 + rand() * 1.4;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aDepth', new THREE.BufferAttribute(depths, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    return geo;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: mouse.current },
          uMouseRadius: { value: 2.6 },
          uScaleFactor: { value: 1 }
        }
      }),
    []
  );

  useFrame((state) => {
    const u = material.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    mouse.current.lerp(mouseTarget.current, 0.06);
    u.uMouse.value.copy(mouse.current);
    const fovRad = (state.camera.fov * Math.PI) / 180;
    const factor = (state.size.height * state.viewport.dpr) / (2 * Math.tan(fovRad / 2));
    u.uScaleFactor.value = factor;
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

function SunSource({ sunRef }) {
  const glow = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255, 228, 170, 1)');
    g.addColorStop(0.35, 'rgba(255, 210, 140, 0.55)');
    g.addColorStop(1, 'rgba(255, 200, 120, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  return (
    <group position={[-3.1, 2.7, -3]}>
      <mesh ref={sunRef} position={[0, 0, 0]}>
        <planeGeometry args={[0.55, 0.55]} />
        <meshBasicMaterial color="#ffd9a0" toneMapped={false} />
      </mesh>
      <mesh>
        <planeGeometry args={[3.4, 3.4]} />
        <meshBasicMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
    </group>
  );
}

function SunBeam() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: BEAM_VERTEX,
        fragmentShader: BEAM_FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } }
      }),
    []
  );
  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });
  return (
    <mesh position={[0.4, 2.6, -3.2]} rotation={[0, 0, 0.62]} material={material}>
      <planeGeometry args={[11, 7]} />
    </mesh>
  );
}

export default function FlourDustScene() {
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio, 2));
  const [mobile] = useState(() => window.innerWidth < 700);
  const sunRef = useRef(null);

  return (
    <Canvas
      dpr={dpr}
      gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 40 }}
      style={{ width: '100%', height: '100%' }}
    >
      <PerformanceMonitor
        flipflops={3}
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(Math.min(window.devicePixelRatio, 2))}
      />
      <DustPoints mobile={mobile} />
      {!mobile && <SunSource sunRef={sunRef} />}
      {!mobile && <SunBeam />}
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.85} luminanceThreshold={0.12} luminanceSmoothing={0.85} mipmapBlur radius={0.72} />
        {!mobile && <GodRays sun={sunRef} samples={48} density={0.92} decay={0.94} weight={0.45} exposure={0.65} resolutionScale={0.5} />}
        <Vignette eskil={false} offset={0.32} darkness={0.4} />
      </EffectComposer>
    </Canvas>
  );
}

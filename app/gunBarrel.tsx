import { useRef, useState } from 'react'
import { Canvas, extend, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Cloud, shaderMaterial, useTexture, ScrollControls, useScroll, Image, Scroll } from '@react-three/drei'
import * as THREE from 'three'
import LinkCircle from './linkCircle'
import ProjectInformation from './projectInformation'

const RiflingMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color('#323232'),
    uLineColor: new THREE.Color('#ff0000'),
    uTiling: new THREE.Vector2(8.0, 2.0),
    uLightDirection: new THREE.Vector3(0,0,-5.1),
    uOverlayTex:null
  },
  `
  #include <common>
  #include <lights_pars_begin>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
  `,
  `
  varying vec2 vUv;
  uniform sampler2D uOverlayTex;
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uLineColor;
  uniform vec2 uTiling;
  uniform vec3 uLightDirection;

  void main() {
      float angle = (vUv.x + uTime *0.002)* uTiling.x * 6.2831 + vUv.y * uTiling.y * 6.2831;
      float wave = sin(angle) * 0.5 + 0.5;
      float height = pow(wave, 5.0); 

      vec4 texColor = texture2D(uOverlayTex, vUv * 2.0);

      float dx = dFdx(height) * 4.0;
      float dy = dFdy(height) * 4.0;
      vec3 normal = normalize(vec3(-dx, -dy, 1.0));

      float diffuse = max(dot(normal, uLightDirection), 0.0);
      
      float spec = pow(max(dot(reflect(-uLightDirection, normal), vec3(0,0,1)), 0.0), 64.0);

      float colorMask = smoothstep(0.4, 0.5, wave);
      vec3 baseColor = mix(uLineColor, uColor, colorMask);

      vec3 combinedColor = baseColor * texColor.rgb;

      gl_FragColor = vec4(baseColor * (diffuse + 0.15) + (spec * 0.3), 1.0);
  }
  `
)

extend({ RiflingMaterial })

const Barrel = () => {
  const texture = useTexture('/metal_tex.jpg')
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping

  const meshRef = useRef<any>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uTime = state.clock.getElapsedTime()
    }
  })

  return (
    <mesh ref={meshRef} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[1, 1, 10, 128, 20, true]} />
      {/* @ts-ignore */}
      <riflingMaterial side={THREE.BackSide} uTiling={[8, 16]} uLightDirection={[0,0,0.05]} uOverlayTex={texture}/>
    </mesh>
  )
}

const GunController = () => {
  const scroll = useScroll()
  
  useFrame((state) => {
    const startZ = -4  
    const endZ = -5    
    const offset = scroll.offset;
    document.documentElement.style.setProperty('--scroll-offset', offset.toString());
    if (offset > 0.55) {
      document.documentElement.style.setProperty('--display-info', 'visible');
    } else {
      document.documentElement.style.setProperty('--display-info', 'hidden');
    }
    let targetZ;

    if (scroll.offset === 0) {
      targetZ = startZ;
    } else {
      targetZ = Math.round(scroll.offset) === 0 ? startZ : endZ;
    }

    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z, 
      targetZ, 
      0.01 
    )

    state.camera.rotation.z = THREE.MathUtils.lerp(
      state.camera.rotation.z,
      Math.round(scroll.offset) * Math.PI * 0.5,
      0.01
    )
  })

  return null
}

export default function GunBarrel() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: 'black' }}>
      <LinkCircle/>
      <ProjectInformation/>
      <Canvas>
        <ScrollControls pages={1} damping={0.2}>
          <PerspectiveCamera makeDefault position={[0, 0, -2]} fov={100} far={100}/>
          <pointLight 
            position={[0, 0, -5.1]} 
            intensity={1} 
            distance={1} 
            color="white" 
          />
          <ambientLight intensity={1}/>
          <GunController/>
          <Barrel />
          <Image onClick={()=>window.open("https://discord.gg/XSrTvXJcsw", "_blank")}
           url="/bond.png" position={[0,0,-4.16]} transparent scale={[0.1, 0.3]}/>
          <group position={[0, 0, -15]}>
            <Cloud 
                opacity={0.10}
                speed={0.2} 
                segments={100} 
                bounds={[15, 30, 1]} 
                volume={25} 
                color="grey"
                fade={10} // Helps smooth out the cloud edges
            />
          </group>
        </ScrollControls>
      </Canvas>
    </div>
  )
}
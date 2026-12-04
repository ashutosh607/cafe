import { useEffect, useRef } from 'react'

function isWebGLAvailable() {
  try {
    const c = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export default function HeroThreeScene({
  storyRef,
  stageRef,
  copyRef,
  capRef,
  onFallback,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const stage = stageRef?.current
    const story = storyRef?.current
    const copy = copyRef?.current
    const cap = capRef?.current
    const canvas = canvasRef.current
    if (!stage || !story || !copy || !cap || !canvas) return

    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (reduce || !isWebGLAvailable()) {
      onFallback?.(true)
      return
    }

    let disposed = false
    let raf = 0
    let vis = true
    let observer = null
    let renderer = null
    let scene = null
    let envRT = null
    const cleanups = []

    async function initScene() {
      const THREE = await import('three')
      if (disposed) return

      const small = window.innerWidth < 768

      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
      } catch {
        onFallback?.(true)
        return
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.outputEncoding = THREE.sRGBEncoding
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.15
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      renderer.setClearColor(0x0b0604, 1)

      scene = new THREE.Scene()
      scene.fog = new THREE.FogExp2(0x0b0604, 0.04)
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)

      /* Fake studio environment so brass and ceramic have reflections */
      const pm = new THREE.PMREMGenerator(renderer)
      const es = new THREE.Scene()
      es.background = new THREE.Color(0x0e0704)
      const envPlanes = [
        [0, 6, 0, 8, 8, 0xffc27a, 3],
        [-7, 1, 3, 4, 6, 0xb86a2e, 1.2],
        [7, 0, -2, 3, 6, 0xffe2b8, 1.4],
      ]
      const envGeos = []
      const envMats = []
      envPlanes.forEach((a) => {
        const g = new THREE.PlaneGeometry(a[3], a[4])
        const m = new THREE.MeshBasicMaterial({
          color: new THREE.Color(a[5]).multiplyScalar(a[6]),
          side: THREE.DoubleSide,
        })
        envGeos.push(g)
        envMats.push(m)
        const mesh = new THREE.Mesh(g, m)
        mesh.position.set(a[0], a[1], a[2])
        mesh.lookAt(0, 0, 0)
        es.add(mesh)
      })
      envRT = pm.fromScene(es, 0.04)
      scene.environment = envRT.texture
      pm.dispose()
      envGeos.forEach((g) => g.dispose())
      envMats.forEach((m) => m.dispose())

      const world = new THREE.Group()
      scene.add(world)

      /* Table */
      const wood = new THREE.MeshStandardMaterial({
        color: 0x2c180c,
        roughness: 0.42,
        metalness: 0.05,
      })
      const table = new THREE.Mesh(
        new THREE.CylinderGeometry(3, 3, 0.14, 96),
        wood
      )
      table.position.y = -1.67
      table.receiveShadow = true
      world.add(table)

      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.5, 6, 24),
        new THREE.MeshStandardMaterial({ color: 0x120905, roughness: 0.7 })
      )
      ped.position.y = -4.7
      world.add(ped)

      /* Cup + Saucer */
      const ceramic = new THREE.MeshStandardMaterial({
        color: 0xf3ebdd,
        roughness: 0.22,
        metalness: 0,
        side: THREE.DoubleSide,
      })
      const L = (p) =>
        new THREE.LatheGeometry(
          p.map((v) => new THREE.Vector2(v[0], v[1])),
          64
        )
      const cup = new THREE.Group()
      cup.add(
        new THREE.Mesh(
          L([
            [0, 0.04],
            [0.85, 0.02],
            [1.05, 0.12],
            [1.12, 0.16],
            [1.07, 0.17],
            [0.85, 0.08],
            [0, 0.07],
          ]),
          ceramic
        )
      )
      const body = new THREE.Mesh(
        L([
          [0, 0.07],
          [0.3, 0.07],
          [0.4, 0.12],
          [0.52, 0.34],
          [0.58, 0.56],
          [0.57, 0.58],
          [0.52, 0.56],
          [0.44, 0.52],
          [0.4, 0.34],
          [0.3, 0.14],
          [0, 0.12],
        ]),
        ceramic
      )
      body.position.y = 0.04
      cup.add(body)

      const coffee = new THREE.Mesh(
        new THREE.CircleGeometry(0.5, 48),
        new THREE.MeshStandardMaterial({
          color: 0x1d0e06,
          roughness: 0.12,
          metalness: 0.1,
        })
      )
      coffee.rotation.x = -Math.PI / 2
      coffee.position.y = 0.5
      cup.add(coffee)

      const handle = new THREE.Mesh(
        new THREE.TorusGeometry(0.2, 0.045, 16, 32, Math.PI * 1.2),
        ceramic
      )
      handle.position.set(0.6, 0.34, 0)
      handle.rotation.z = -Math.PI * 0.6
      cup.add(handle)

      cup.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true
          o.receiveShadow = true
        }
      })
      cup.scale.setScalar(1.55)
      cup.position.set(0, -1.6, 0.1)
      world.add(cup)

      /* Pendant Lamp (lowered pivot to y = 5.6 for navbar clearance) */
      const pivot = new THREE.Group()
      pivot.position.set(0, 5.6, 0)
      world.add(pivot)

      const brass = new THREE.MeshStandardMaterial({
        color: 0xb8873f,
        metalness: 1,
        roughness: 0.32,
        side: THREE.DoubleSide,
        envMapIntensity: 1.4,
      })
      const cord = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 4.4, 8),
        new THREE.MeshStandardMaterial({ color: 0x080504, roughness: 0.8 })
      )
      cord.position.y = -2.2
      pivot.add(cord)

      const shP = [
        [0.07, 0.64],
        [0.22, 0.6],
        [0.52, 0.46],
        [0.88, 0.16],
        [1.08, -0.12],
        [1.14, -0.3],
      ]
      const lamp = new THREE.Group()
      lamp.position.y = -4.5
      pivot.add(lamp)
      lamp.add(new THREE.Mesh(L(shP), brass))

      const inner = new THREE.Mesh(
        L(shP.map((v) => [v[0] * 0.97, v[1] - 0.01])),
        new THREE.MeshBasicMaterial({ color: 0xffb45e, side: THREE.BackSide })
      )
      lamp.add(inner)

      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xfff1d4 })
      )
      bulb.position.y = -0.1
      lamp.add(bulb)

      const glow = (() => {
        const c = document.createElement('canvas')
        c.width = c.height = 128
        const g = c.getContext('2d')
        const r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
        r.addColorStop(0, 'rgba(255,210,130,1)')
        r.addColorStop(0.3, 'rgba(255,170,70,.4)')
        r.addColorStop(1, 'rgba(255,150,50,0)')
        g.fillStyle = r
        g.fillRect(0, 0, 128, 128)
        return new THREE.CanvasTexture(c)
      })()

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glow,
          blending: THREE.AdditiveBlending,
          transparent: true,
          depthWrite: false,
          opacity: 0.9,
        })
      )
      halo.scale.set(3.4, 3.4, 1)
      halo.position.y = -0.5
      lamp.add(halo)

      /* SpotLight (intensity lowered ~25% for closer bulb) */
      const spotAngle = 0.58
      const spot = new THREE.SpotLight(
        0xffb86b,
        small ? 68 : 98,
        16,
        spotAngle,
        0.85,
        1.6
      )
      spot.position.set(0, -0.25, 0)
      spot.castShadow = true
      spot.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024)
      spot.shadow.bias = -0.0004
      spot.shadow.radius = 6
      const tgt = new THREE.Object3D()
      tgt.position.set(0, -5, 0)
      lamp.add(tgt)
      spot.target = tgt
      lamp.add(spot)

      const fill = new THREE.PointLight(0xff9a50, 6, 12, 2)
      fill.position.set(0, -0.8, 0.6)
      lamp.add(fill)
      scene.add(new THREE.AmbientLight(0x2a1608, 0.5))

      /* Recomputed Visible Light Cone: bulb (world y = 1.0) to table top (world y = -1.60) */
      const H = 2.6
      const coneRadius = H * Math.tan(spotAngle)
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(coneRadius, H, 64, 1, true),
        new THREE.ShaderMaterial({
          uniforms: { H: { value: H } },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          vertexShader:
            'varying float vy;void main(){vy=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader:
            'uniform float H;varying float vy;void main(){float k=(vy+H*.5)/H;float a=.03+pow(k,2.2)*.13;gl_FragColor=vec4(1.,.7,.36,a);}',
        })
      )
      cone.position.y = -0.1 - H / 2
      lamp.add(cone)

      /* Dust scaled to fit the recomputed light cone */
      const N = small ? 40 : 90
      const pos = new Float32Array(N * 3)
      for (let i = 0; i < N; i++) {
        const a = Math.random() * 6.28
        const y = -1.5 + Math.random() * 2.3
        const coneFrac = Math.max(0.08, (1.0 - y) / H)
        const r = Math.sqrt(Math.random()) * coneRadius * 0.78 * coneFrac
        pos[i * 3] = Math.cos(a) * r
        pos[i * 3 + 1] = y
        pos[i * 3 + 2] = Math.sin(a) * r
      }
      const dg = new THREE.BufferGeometry()
      dg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const dust = new THREE.Points(
        dg,
        new THREE.PointsMaterial({
          map: glow,
          size: 0.085,
          color: 0xffd49a,
          transparent: true,
          opacity: 0.7,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
      world.add(dust)

      /* Steam */
      const wisp = (() => {
        const c = document.createElement('canvas')
        c.width = 64
        c.height = 128
        const g = c.getContext('2d')
        const r = g.createRadialGradient(32, 64, 0, 32, 64, 60)
        r.addColorStop(0, 'rgba(255,240,220,.8)')
        r.addColorStop(1, 'rgba(255,240,220,0)')
        g.fillStyle = r
        g.fillRect(0, 0, 64, 128)
        return new THREE.CanvasTexture(c)
      })()
      const steam = []
      for (let i = 0; i < 6; i++) {
        const s = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: wisp,
            transparent: true,
            opacity: 0,
            depthWrite: false,
          })
        )
        s.userData = {
          o: i / 6,
          x: (Math.random() - 0.5) * 0.35,
          ph: Math.random() * 6,
        }
        world.add(s)
        steam.push(s)
      }

      /* Layout / Scroll / Pointer */
      let aspect = 1
      let baseX = 0
      let dist = 10
      const layout = () => {
        const w = stage.clientWidth || 1
        const h = stage.clientHeight || 1
        aspect = w / h
        renderer.setSize(w, h, false)
        camera.aspect = aspect
        dist = aspect < 1 ? 14 : aspect < 1.4 ? 12 : 10
        const halfW = Math.tan((19 * Math.PI) / 180) * dist * aspect
        baseX = aspect > 1.1 ? halfW * 0.42 : 0
        camera.updateProjectionMatrix()
      }
      layout()
      window.addEventListener('resize', layout)
      cleanups.push(() => window.removeEventListener('resize', layout))

      let tx = 0
      let ty = 0
      let mx = 0
      let my = 0
      let sp = 0

      if (!small) {
        const onPointerMove = (e) => {
          tx = e.clientX / window.innerWidth - 0.5
          ty = e.clientY / window.innerHeight - 0.5
        }
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        cleanups.push(() =>
          window.removeEventListener('pointermove', onPointerMove)
        )
      }

      const ease = (x) =>
        x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2

      const frame = (ms) => {
        raf = 0
        if (disposed || !vis || document.hidden) return

        const t = ms * 0.001
        const max = Math.max(1, story.offsetHeight - window.innerHeight)
        const p = Math.min(1, Math.max(0, window.scrollY / max))
        sp += (p - sp) * 0.08
        const e = ease(sp)
        mx += (tx - mx) * 0.04
        my += (ty - my) * 0.04

        pivot.rotation.z = Math.sin(t * 0.45) * 0.025 + mx * 0.07
        pivot.rotation.x = Math.cos(t * 0.37) * 0.012 - my * 0.04
        halo.material.opacity = 0.85 + Math.sin(t * 1.3) * 0.05

        const isStacked = window.innerWidth <= 820
        world.position.x = baseX * (1 - e)
        world.position.y = isStacked ? 0.95 * (1 - e) : 0
        camera.position.set(
          mx * 0.35,
          0.35 + (-0.9 - 0.35) * e - my * 0.2,
          dist + (5.8 - dist) * e
        )
        camera.lookAt(world.position.x * 0.2, -0.45 + (-1.1 + 0.45) * e, 0)

        dust.rotation.y = t * 0.03
        dust.position.y = Math.sin(t * 0.2) * 0.08
        steam.forEach((s) => {
          const u = s.userData
          const k = (t * 0.07 + u.o) % 1
          s.position.set(
            cup.position.x + u.x + Math.sin(t * 0.6 + u.ph) * 0.12 * k,
            -0.75 + k * 2.2,
            0.1
          )
          s.scale.set(0.5 + k * 0.8, 0.9 + k * 1.1, 1)
          s.material.opacity = Math.sin(k * Math.PI) * 0.16
        })

        copy.style.opacity = String(Math.max(0, 1 - sp * 2.6))
        copy.style.transform = isStacked
          ? `translateY(${-sp * 60}px)`
          : `translateY(calc(-46% - ${sp * 60}px))`

        const c2 = Math.min(1, Math.max(0, (sp - 0.55) / 0.3))
        cap.style.opacity = String(c2)
        cap.style.transform = `translateY(${(1 - c2) * 24}px)`

        renderer.render(scene, camera)
        raf = requestAnimationFrame(frame)
      }

      const go = () => {
        if (!disposed && vis && !document.hidden && !raf) {
          raf = requestAnimationFrame(frame)
        }
      }

      observer = new IntersectionObserver(
        (entries) => {
          vis = entries[0].isIntersecting
          if (vis) go()
        },
        { threshold: 0.01 }
      )
      observer.observe(stage)

      document.addEventListener('visibilitychange', go)
      cleanups.push(() =>
        document.removeEventListener('visibilitychange', go)
      )

      go()
    }

    initScene()

    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      if (observer) observer.disconnect()
      cleanups.forEach((fn) => fn())
      if (scene) {
        scene.traverse((o) => {
          if (o.geometry) o.geometry.dispose()
          if (o.material) {
            if (Array.isArray(o.material)) {
              o.material.forEach((m) => {
                if (m.map) m.map.dispose()
                m.dispose()
              })
            } else {
              if (o.material.map) o.material.map.dispose()
              o.material.dispose()
            }
          }
        })
      }
      if (envRT) envRT.dispose()
      if (renderer) renderer.dispose()
    }
  }, [storyRef, stageRef, copyRef, capRef, onFallback])

  return <canvas ref={canvasRef} className="lamp-canvas" aria-hidden="true" />
}

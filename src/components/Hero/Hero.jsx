import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import { gsap } from 'gsap'
import {
  ArrowRight,
  Check,
  Snowflake,
  Star,
} from 'lucide-react'


/* =========================================================
   PARTICLE FIELD
========================================================= */

function ParticleField() {
  const ref = useRef()

  const count = 1600
  const positions = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y =
        state.clock.elapsedTime * 0.035
    }
  })

  return (
    <Points
      ref={ref}
      positions={positions}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        transparent
        color="#d4b06a"
        size={0.026}
        sizeAttenuation
        depthWrite={false}
        opacity={0.35}
      />
    </Points>
  )
}


/* =========================================================
   FALLING SNOW
========================================================= */

const SNOW_FLAKES = Array.from(
  { length: 46 },
  (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 3 + Math.random() * 4,
    opacity: 0.35 + Math.random() * 0.5,
    duration: 9 + Math.random() * 9,
    delay: -Math.random() * 18,
    sway: Math.round(-40 + Math.random() * 80),
    rest: Math.round(40 + Math.random() * 560),
  })
)


/* =========================================================
   OFFER
========================================================= */

const offerHighlights = [
  '7 Page Professional Website',
  'FREE Hosting (1 Year)',
  'FREE Premium Domain (1 Year)',
  '1 FREE Service',
]


/* =========================================================
   SNOWFLAKE GEOMETRY
========================================================= */

const CX = 240
const CY = 240

// 6 arms of the snowflake
const ARMS = Array.from({ length: 6 }, (_, i) => i * 60)

// side branches on each arm: [position along arm, branch length]
const BRANCHES = [
  [0.35, 0.2],
  [0.58, 0.17],
  [0.8, 0.12],
]

// outer ring of 24 dots
const RING_DOTS = Array.from({ length: 24 }, (_, i) => {
  const a = (i * Math.PI) / 12
  return {
    x: (CX + 200 * Math.cos(a)).toFixed(1),
    y: (CY + 200 * Math.sin(a)).toFixed(1),
    big: i % 2 === 0,
  }
})

// centre hexagon
const HEX_POINTS = Array.from({ length: 6 }, (_, k) => {
  const a = -Math.PI / 2 + (k * Math.PI) / 3
  return `${(CX + 42 * Math.cos(a)).toFixed(1)},${(CY + 42 * Math.sin(a)).toFixed(1)}`
}).join(' ')

// 6-point star in the centre
function starPoints(cx, cy, outer, inner, n) {
  const pts = []
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n
    const r = i % 2 ? inner : outer
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
  }
  return pts.join(' ')
}

const CENTRE_STAR = starPoints(CX, CY, 24, 10, 6)


function SnowflakeArms({ length, color, width }) {
  return (
    <g
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
    >
      {ARMS.map((rotate) => (
        <g
          key={rotate}
          transform={`rotate(${rotate} ${CX} ${CY})`}
        >
          <line
            x1={CX}
            y1={CY}
            x2={CX}
            y2={CY - length}
          />

          {BRANCHES.map(([pos, len]) => {
            const y = CY - length * pos
            const l = length * len * 0.7
            return (
              <g key={pos}>
                <line x1={CX} y1={y} x2={CX - l} y2={y - l} />
                <line x1={CX} y1={y} x2={CX + l} y2={y - l} />
              </g>
            )
          })}

          <polygon
            points={`${CX},${CY - length - 10} ${CX + 6},${CY - length} ${CX},${CY - length + 10} ${CX - 6},${CY - length}`}
            fill={color}
            stroke="none"
          />
        </g>
      ))}
    </g>
  )
}


/* =========================================================
   CSS
========================================================= */

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&display=swap');


  :root {
    --sage: #f0f5ee;
    --sage2: #e4ede1;
    --sage3: #c8ddc4;

    --green: #3d6e38;
    --green2: #5a8e54;
    --green3: #8ab87a;

    --ink: #1e3a1a;
    --muted: #4d6e48;

    --gold: #d4b06a;
    --gold2: #b88a3b;
    --gold3: #f0d596;
    --gold-text: #85621c;

    --cream: #faf7ed;
  }


  /* =====================================================
     HERO
  ===================================================== */

  .hero {
    position: relative;
    min-height: 100vh;

    background:
      radial-gradient(
        circle at 78% 40%,
        rgba(212,176,106,0.20),
        transparent 34%
      ),
      radial-gradient(
        circle at 0% 100%,
        rgba(138,184,122,0.26),
        transparent 36%
      ),
      var(--sage);

    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    align-items: center;
    overflow: hidden;
    padding: 110px 56px 90px;
    gap: 70px;
  }


  /* =====================================================
     PARTICLE CANVAS
  ===================================================== */

  .hero__canvas {
    position: absolute;
    inset: 0;
    z-index: 0;
    opacity: 0.35;
    pointer-events: none;
  }


  /* =====================================================
     FALLING SNOW
  ===================================================== */

  .hero__snow {
    position: absolute;
    inset: 0;
    z-index: 1;
    overflow: hidden;
    pointer-events: none;
  }


  .hero__flake {
    position: absolute;
    top: -12px;

    width: var(--flake-size);
    height: var(--flake-size);

    border-radius: 50%;

    background: var(--green3);

    opacity: var(--flake-opacity);

    animation:
      snowFall
      var(--flake-duration)
      linear
      var(--flake-delay)
      infinite;
  }


  @keyframes snowFall {

    0% {
      transform: translate3d(0, -20px, 0);
    }

    50% {
      transform: translate3d(var(--flake-sway), 50vh, 0);
    }

    100% {
      transform: translate3d(0, 110vh, 0);
    }
  }


  /* =====================================================
     CONTENT
  ===================================================== */

  .hero__content {
    position: relative;
    z-index: 3;
    max-width: 620px;
  }


  /* =====================================================
     BADGE
  ===================================================== */

  .hero__badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;

    border: 1px solid var(--gold);
    background: rgba(212,176,106,0.14);

    padding: 7px 16px;

    font-family: 'Jost', sans-serif;
    font-weight: 400;
    font-size: 10px;
    letter-spacing: 0.3em;
    text-transform: uppercase;

    color: var(--gold-text);

    margin-bottom: 28px;
  }


  .hero__badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--gold2);

    animation:
      heroBlink
      2s
      ease-in-out
      infinite;
  }


  @keyframes heroBlink {

    0%,
    100% {
      opacity: 1;
    }

    50% {
      opacity: 0.25;
    }
  }


  /* =====================================================
     HEADING
  ===================================================== */

  .hero__heading {
    font-family:
      'Cormorant Garamond',
      serif;

    font-weight: 400;

    font-size:
      clamp(46px, 6vw, 82px);

    line-height: 1.03;
    letter-spacing: 0.01em;

    color: var(--ink);

    margin: 0 0 18px;

    display: flex;
    flex-direction: column;

    text-wrap: balance;
  }


  .hero__word {
    font-style: italic;
    font-weight: 500;
    color: var(--green2);
  }


  .hero__gold-word {
    color: var(--gold2);
    font-style: italic;
  }


  /* =====================================================
     SUBTITLE
  ===================================================== */

  .hero__subtitle {
    font-family: 'Jost', sans-serif;
    font-weight: 400;
    font-size: 16px;
    letter-spacing: 0.03em;
    color: var(--green);
    margin: 0 0 14px;
  }


  .hero__sub {
    font-family: 'Jost', sans-serif;
    font-weight: 300;
    font-size: 14px;
    letter-spacing: 0.04em;
    line-height: 1.9;
    color: var(--muted);
    max-width: 470px;
    margin: 0 0 32px;
  }


  /* =====================================================
     BUTTONS
  ===================================================== */

  .hero__cta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 14px;
    margin-bottom: 40px;
  }


  .hero__btn-main {
    display: inline-flex;
    align-items: center;
    gap: 10px;

    min-height: 48px;

    font-family: 'Jost', sans-serif;
    font-weight: 500;
    font-size: 11px;
    letter-spacing: 0.24em;
    text-transform: uppercase;

    color: var(--sage);
    background: var(--green);

    border: none;
    padding: 0 30px;

    cursor: pointer;
    text-decoration: none;

    transition:
      background 0.3s,
      transform 0.3s,
      box-shadow 0.3s;
  }


  .hero__btn-main:hover {
    background: var(--ink);
    transform: translateY(-2px);
    box-shadow:
      0 14px 28px
      rgba(30,58,26,0.18);
  }


  .hero__btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 8px;

    min-height: 48px;

    font-family: 'Jost', sans-serif;
    font-weight: 400;
    font-size: 11px;
    letter-spacing: 0.24em;
    text-transform: uppercase;

    color: var(--green);
    background: transparent;

    border: 1px solid var(--green3);
    padding: 0 30px;

    cursor: pointer;
    text-decoration: none;

    transition:
      background 0.3s,
      color 0.3s,
      transform 0.3s;
  }


  .hero__btn-ghost:hover {
    background: var(--green3);
    color: var(--ink);
    transform: translateY(-2px);
  }


  .hero__btn-main:focus-visible,
  .hero__btn-ghost:focus-visible {
    outline: 2px solid var(--green);
    outline-offset: 3px;
  }


  /* =====================================================
     HIGHLIGHTS
  ===================================================== */

  .hero__highlights {
    display: grid;
    grid-template-columns:
      repeat(auto-fit, minmax(230px, 1fr));
    gap: 12px 24px;
    padding-top: 24px;
    border-top:
      1px solid
      rgba(184,138,59,0.45);
  }


  .hero__highlight-item {
    display: flex;
    align-items: center;
    gap: 12px;

    font-family: 'Jost', sans-serif;
    font-weight: 400;
    font-size: 13px;
    letter-spacing: 0.04em;

    color: var(--ink);
  }


  .hero__highlight-check {
    display: grid;
    place-items: center;

    width: 20px;
    height: 20px;

    border-radius: 50%;

    background: rgba(90,142,84,0.16);
    color: var(--green);

    flex-shrink: 0;
  }


  /* =====================================================
     RIGHT SIDE - ARCH
  ===================================================== */

  .hero__visual-wrap {
    position: relative;
    z-index: 3;
    display: flex;
    justify-content: center;
  }


  .arch {
    position: relative;

    width: 100%;
    max-width: 440px;

    aspect-ratio: 440 / 560;

    overflow: hidden;

    border-radius: 220px 220px 0 0;

    border:
      1px solid
      rgba(184,138,59,0.7);

    background:
      linear-gradient(
        160deg,
        #faf7ed 0%,
        #edf4e9 55%,
        #dfeadb 100%
      );

    box-shadow:
      0 0 0 8px rgba(212,176,106,0.12),
      0 34px 70px rgba(61,110,56,0.16);
  }


  .arch__art {
    position: absolute;
    left: 0;
    right: 0;
    top: 17%;
    width: 100%;
    height: auto;
    display: block;
  }


  .arch__label {
    position: absolute;
    left: 0;
    right: 0;
    top: 11%;

    z-index: 5;

    text-align: center;

    font-family: 'Jost', sans-serif;
    font-size: 10px;
    letter-spacing: 0.34em;
    text-transform: uppercase;

    color: var(--gold-text);
  }


  /* Snowflake motion */

  .arch__spin {
    transform-box: fill-box;
    transform-origin: center;
    animation: archSpin 90s linear infinite;
  }


  .arch__spin--rev {
    animation:
      archSpin
      140s
      linear
      reverse
      infinite;
  }


  @keyframes archSpin {

    to {
      transform: rotate(360deg);
    }
  }


  .arch__halo {
    animation:
      archHalo
      3.6s
      ease-in-out
      infinite;
  }


  @keyframes archHalo {

    0%,
    100% {
      opacity: 0.7;
    }

    50% {
      opacity: 1;
    }
  }


  /* Hanging stars */

  .arch__star {
    position: absolute;
    top: 0;

    display: flex;
    flex-direction: column;
    align-items: center;

    transform-origin: 50% 0;

    animation:
      starSwing
      5s
      ease-in-out
      infinite;

    z-index: 4;
  }


  .arch__star::before {
    content: '';

    display: block;

    width: 1px;
    height: var(--string);

    background: rgba(184,138,59,0.6);
  }


  .arch__star span {
    display: block;

    width: var(--size);
    height: var(--size);

    background: var(--color);

    clip-path: polygon(
      50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%,
      50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%
    );

    filter:
      drop-shadow(0 0 8px rgba(212,176,106,0.55));
  }


  .arch__star--one {
    left: 16%;

    --string: 76px;
    --size: 20px;
    --color: var(--gold2);
  }


  .arch__star--two {
    right: 18%;

    --string: 96px;
    --size: 17px;
    --color: var(--green2);

    animation-delay: -2s;
  }


  @keyframes starSwing {

    0%,
    100% {
      transform: rotate(1.8deg);
    }

    50% {
      transform: rotate(-1.8deg);
    }
  }


  /* Offer ribbon */

  .arch__offer {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;

    z-index: 8;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    padding: 18px 24px;

    background: rgba(255,255,255,0.6);

    border-top:
      1px solid
      rgba(184,138,59,0.4);
  }


  .arch__offer span {
    font-family: 'Jost', sans-serif;
    font-weight: 500;
    font-size: 10px;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--green);
  }


  .arch__offer svg {
    color: var(--gold2);
  }


  /* =====================================================
     RESPONSIVE
  ===================================================== */

  @media (max-width: 900px) {

    .hero {
      grid-template-columns: 1fr;
      padding:
        95px
        24px
        80px;
      gap: 56px;
    }
  }


  @media (max-width: 600px) {

    .hero {
      padding:
        82px
        20px
        70px;
    }


    .hero__cta {
      flex-direction: column;
      align-items: flex-start;
    }


    .arch {
      border-radius: 180px 180px 0 0;
    }
  }


  @media (prefers-reduced-motion: reduce) {

    .hero__flake,
    .hero__badge-dot,
    .arch__spin,
    .arch__halo,
    .arch__star {
      animation: none;
    }

    .hero__flake {
      transform: translateY(var(--flake-rest));
    }
  }
`


/* =========================================================
   HERO
========================================================= */

export default function Hero() {

  const headingRef = useRef()
  const subtitleRef = useRef()
  const subRef = useRef()

  const badgeRef = useRef()
  const ctaRef = useRef()
  const highlightsRef = useRef()


  useEffect(() => {

    const ctx = gsap.context(() => {

      /* Badge */

      gsap.from(badgeRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
      })


      /* Heading */

      gsap.from(
        headingRef.current.children,
        {
          opacity: 0,
          y: 60,
          stagger: 0.12,
          duration: 1,
          delay: 0.4,
          ease: 'power4.out',
        }
      )


      /* Subtitle */

      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        delay: 0.85,
        ease: 'power3.out',
      })


      /* Description */

      gsap.from(subRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 1,
        ease: 'power3.out',
      })


      /* Buttons */

      gsap.from(
        ctaRef.current.children,
        {
          opacity: 0,
          y: 20,
          stagger: 0.12,
          duration: 0.7,
          delay: 1.2,
          ease: 'power3.out',
        }
      )


      /* Highlights */

      gsap.from(
        highlightsRef.current.children,
        {
          opacity: 0,
          x: -16,
          stagger: 0.1,
          duration: 0.6,
          delay: 1.5,
          ease: 'power3.out',
        }
      )

    })


    return () => ctx.revert()

  }, [])


  return (
    <>
      <style>{CSS}</style>


      <section className="hero">


        {/* =================================================
            PARTICLE BACKGROUND
        ================================================= */}

        <div
          className="hero__canvas"
          aria-hidden="true"
        >
          <Canvas
            camera={{
              position: [0, 0, 6],
              fov: 60,
            }}
            gl={{
              antialias: false,
            }}
          >

            <ambientLight intensity={0.4} />

            <pointLight
              position={[5, 5, 5]}
              intensity={0.4}
              color="#d4b06a"
            />

            <ParticleField />

          </Canvas>
        </div>


        {/* =================================================
            FALLING SNOW
        ================================================= */}

        <div
          className="hero__snow"
          aria-hidden="true"
        >

          {SNOW_FLAKES.map((flake) => (

            <span
              key={flake.id}
              className="hero__flake"

              style={{
                left: `${flake.left}%`,

                '--flake-size':
                  `${flake.size}px`,

                '--flake-opacity':
                  flake.opacity,

                '--flake-duration':
                  `${flake.duration}s`,

                '--flake-delay':
                  `${flake.delay}s`,

                '--flake-sway':
                  `${flake.sway}px`,

                '--flake-rest':
                  `${flake.rest}px`,
              }}
            />

          ))}

        </div>


        {/* =================================================
            LEFT CONTENT
        ================================================= */}

        <div className="hero__content">


          {/* Badge */}

          <div
            className="hero__badge"
            ref={badgeRef}
          >

            <span className="hero__badge-dot" />

            <Snowflake size={11} />

            Christmas Special Offer

          </div>


          {/* Heading */}

          <h1
            className="hero__heading"
            ref={headingRef}
          >

            <span>
              Make Your Business
            </span>

            <span className="hero__word">

              Shine This

              <span className="hero__gold-word">
                {' '}Christmas
              </span>

            </span>

          </h1>


          {/* Subtitle */}

          <p
            className="hero__subtitle"
            ref={subtitleRef}
          >
            Launch Your Business Website
            This Christmas
          </p>


          {/* Description */}

          <p
            className="hero__sub"
            ref={subRef}
          >
            Give your business a brighter digital
            presence this festive season with a
            professional website designed to attract
            customers and grow your brand.
          </p>


          {/* Buttons */}

          <div
            className="hero__cta"
            ref={ctaRef}
          >

            <Link
              to="/contact"
              className="hero__btn-main"
            >

              Start Your Project

              <ArrowRight size={15} />

            </Link>


            <Link
              to="/pricing"
              className="hero__btn-ghost"
            >

              View Offer

            </Link>

          </div>


          {/* Highlights */}

          <div
            className="hero__highlights"
            ref={highlightsRef}
          >

            {offerHighlights.map((item) => (

              <div
                className="hero__highlight-item"
                key={item}
              >

                <span
                  className="hero__highlight-check"
                >

                  <Check
                    size={11}
                    strokeWidth={3}
                  />

                </span>

                {item}

              </div>

            ))}

          </div>

        </div>


        {/* =================================================
            RIGHT SIDE
            ARCH WITH SNOWFLAKE
        ================================================= */}

        <motion.div
          className="hero__visual-wrap"

          initial={{
            opacity: 0,
            x: 70,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          transition={{
            delay: 0.8,
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <div className="arch">


            {/* Hanging stars */}

            <div
              className="arch__star arch__star--one"
              aria-hidden="true"
            >
              <span />
            </div>

            <div
              className="arch__star arch__star--two"
              aria-hidden="true"
            >
              <span />
            </div>


            {/* Snowflake */}

            <svg
              className="arch__art"
              viewBox="0 0 480 480"
              role="img"
              aria-label="Large snowflake with a gold star in the centre"
            >

              <defs>

                <radialGradient
                  id="archGlow"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop
                    offset="0"
                    stopColor="#FFD66E"
                    stopOpacity="0.7"
                  />
                  <stop
                    offset="0.5"
                    stopColor="#E9B94F"
                    stopOpacity="0.22"
                  />
                  <stop
                    offset="1"
                    stopColor="#E9B94F"
                    stopOpacity="0"
                  />
                </radialGradient>

                <linearGradient
                  id="archStar"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0" stopColor="#F0D596" />
                  <stop offset="1" stopColor="#B88A3B" />
                </linearGradient>

              </defs>


              {/* Dotted outer ring */}

              <circle
                className="arch__spin arch__spin--rev"
                cx={CX}
                cy={CY}
                r="226"
                fill="none"
                stroke="#b88a3b"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="0.1 13"
                opacity="0.75"
              />


              {/* Ring of dots */}

              <g className="arch__spin">
                {RING_DOTS.map((dot, i) => (
                  <circle
                    key={i}
                    cx={dot.x}
                    cy={dot.y}
                    r={dot.big ? 3.5 : 2}
                    fill={dot.big ? '#b88a3b' : '#8ab87a'}
                  />
                ))}
              </g>


              {/* Centre disc */}

              <circle
                cx={CX}
                cy={CY}
                r="186"
                fill="#faf7ed"
                stroke="#b88a3b"
                strokeWidth="1"
                strokeOpacity="0.5"
              />


              {/* Glow */}

              <circle
                className="arch__halo"
                cx={CX}
                cy={CY}
                r="110"
                fill="url(#archGlow)"
              />


              {/* Back snowflake (light, turns the other way) */}

              <g
                className="arch__spin arch__spin--rev"
                opacity="0.55"
              >
                <g transform={`rotate(30 ${CX} ${CY})`}>
                  <SnowflakeArms
                    length={120}
                    color="#8ab87a"
                    width={2}
                  />
                </g>
              </g>


              {/* Main snowflake */}

              <g className="arch__spin">
                <SnowflakeArms
                  length={165}
                  color="#3d6e38"
                  width={2.6}
                />
              </g>


              {/* Centre hexagon + star */}

              <polygon
                points={HEX_POINTS}
                fill="#faf7ed"
                stroke="#3d6e38"
                strokeWidth="2"
              />

              <polygon
                points={CENTRE_STAR}
                fill="url(#archStar)"
              />

              <circle
                cx={CX}
                cy={CY}
                r="5"
                fill="#faf7ed"
              />

            </svg>


            {/* Label */}

            <div className="arch__label">
              Zenovate · Merry Christmas
            </div>


            {/* Bottom offer ribbon */}

            <div className="arch__offer">

              <Star
                size={12}
                fill="currentColor"
              />

              <span>
                Special Christmas Website Offer
              </span>

              <Star
                size={12}
                fill="currentColor"
              />

            </div>

          </div>

        </motion.div>


      </section>
    </>
  )
}
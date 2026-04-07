import { Canvas, useFrame } from '@react-three/fiber'
import {
  Environment,
  Float,
  MeshDistortMaterial,
  Scroll,
  ScrollControls,
  useScroll,
} from '@react-three/drei'
import { Bloom, EffectComposer, Noise } from '@react-three/postprocessing'
import { motion } from 'framer-motion'
import { BlendFunction } from 'postprocessing'
import { useRef } from 'react'
import * as THREE from 'three'

const trustMarks = ['Founder-led', 'Positioning first', 'Custom build', 'Fast handoff', 'Premium perception']

const stagePillars = ['Positioning', 'Design', 'Performance', 'Conversion']

const serviceCards = [
  {
    title: 'Positioning & Message',
    copy:
      'We clarify what makes your offer credible, expensive, and easy to trust, then build the site around that story.',
  },
  {
    title: 'Premium UI & Motion',
    copy:
      'Every page is art-directed to feel calm, sharp, and expensive, with motion that adds status without becoming noise.',
  },
  {
    title: 'Conversion Architecture',
    copy:
      'We structure your pages so visitors understand the value fast, feel reassured, and know exactly what to do next.',
  },
  {
    title: 'Build & CMS Handoff',
    copy:
      'You get a modern, fast site with clean deployment and an editing flow that does not trap you in developer dependency.',
  },
]

const proofCards = [
  { label: 'Typical project', value: 'USD 3K-5K', detail: 'Premium websites for ambitious service businesses and boutique brands.' },
  { label: 'Turnaround', value: '2-4 weeks', detail: 'Fast enough to create momentum, careful enough to still feel bespoke.' },
  { label: 'Focus', value: 'High trust', detail: 'Built to make your brand feel more established before the first call happens.' },
]

const investmentReasons = [
  'Clear positioning that helps your business look easier to trust and easier to choose.',
  'Premium design and motion that make a serious offer feel more established online.',
  'Fast, modern development so the site behaves like a sales asset, not a design mockup.',
]

const investmentCards = [
  {
    label: '01',
    title: 'Offer positioning',
    copy:
      'We define the message, hierarchy, and trust cues so the site explains your value clearly instead of sounding like every other studio.',
  },
  {
    label: '02',
    title: 'Premium visual system',
    copy:
      'Typography, spacing, motion, and layout are art directed to make your business feel calm, established, and expensive.',
  },
  {
    label: '03',
    title: 'Conversion structure',
    copy:
      'Every section earns its place: social proof, process clarity, objections, CTA timing, and mobile hierarchy are built on purpose.',
  },
  {
    label: '04',
    title: 'Launch-ready build',
    copy:
      'Responsive front-end development, performance tuning, and clean handoff mean the project looks good in Figma and in the real world.',
  },
]

const comparisonCards = [
  {
    title: 'Cheap website',
    tone: 'muted',
    items: [
      'Template structure that makes your business look interchangeable.',
      'Little message strategy, so visitors still do the work of figuring you out.',
      'Weak spacing, weak motion, weak mobile polish.',
      'Often cheaper upfront, but expensive in lost trust and lower close rates.',
    ],
  },
  {
    title: 'Nanhu website',
    tone: 'highlight',
    items: [
      'Custom structure built around how your best clients evaluate quality.',
      'Sharper positioning so the offer feels easier to trust and easier to buy.',
      'Premium visual detail that supports higher pricing and stronger first impressions.',
      'A site that can help justify your own rates every time you send the link.',
    ],
  },
]

const processSteps = [
  {
    step: '01',
    title: 'Brand diagnosis',
    copy:
      'We audit your current site, offer, and buyer journey to identify where trust is leaking and what needs to feel more premium.',
  },
  {
    step: '02',
    title: 'Narrative & structure',
    copy:
      'We build a sharper content hierarchy, map each section to buyer intent, and decide where visuals should reassure, impress, or convert.',
  },
  {
    step: '03',
    title: 'Design & development',
    copy:
      'We design the interface, motion system, and polished build together so what you approve is what actually launches.',
  },
  {
    step: '04',
    title: 'Launch & refinement',
    copy:
      'We hand over a production-ready website with clean QA, launch support, and a site your team feels proud to send people to.',
  },
]

const faqItems = [
  {
    question: 'Who is this for?',
    answer:
      'Best fit is a founder, consultant, agency, or premium service business that already has a strong offer and needs a stronger digital first impression.',
  },
  {
    question: 'What does the 3-5K range include?',
    answer:
      'Strategy, visual direction, responsive design, development, animations, core pages, and launch handoff. Scope expands based on content depth and custom requirements.',
  },
  {
    question: 'Do you write the copy too?',
    answer:
      'We shape the message and section hierarchy with you. Full copywriting can be added, but even in leaner scopes we improve clarity and conversion language.',
  },
  {
    question: 'How involved do I need to be?',
    answer:
      'Mostly in the right moments: kickoff, direction approval, and final review. The goal is high-touch quality without creating drag for your team.',
  },
]

function PremiumObject() {
  const groupRef = useRef<THREE.Group>(null)
  const foundationRef = useRef<THREE.Mesh>(null)
  const frameRef = useRef<THREE.Mesh>(null)
  const upperPanelRef = useRef<THREE.Mesh>(null)
  const lowerPanelRef = useRef<THREE.Mesh>(null)
  const beaconRef = useRef<THREE.Mesh>(null)

  const scroll = useScroll()

  useFrame((state, delta) => {
    if (
      !groupRef.current ||
      !foundationRef.current ||
      !frameRef.current ||
      !upperPanelRef.current ||
      !lowerPanelRef.current ||
      !beaconRef.current
    ) {
      return
    }

    const offset = scroll.offset
    const compact = state.size.width < 900
    const formation = THREE.MathUtils.smoothstep(offset, 0.04, 0.92)
    const targetX = Math.sin(offset * Math.PI * 2.2) * (compact ? 0.24 : 0.72)
    const targetY = Math.cos(offset * Math.PI * 2.2) * (compact ? 0.2 : 0.42) - offset * (compact ? 0.5 : 0.98)
    const targetScale = compact ? 0.9 : 1.02 + Math.sin(offset * Math.PI * 2) * 0.05

    groupRef.current.rotation.x += delta * 0.18
    groupRef.current.rotation.y += delta * 0.22
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.08)
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.08)
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.08),
    )

    foundationRef.current.rotation.y -= delta * 0.14
    frameRef.current.rotation.z += delta * 0.38
    upperPanelRef.current.rotation.y += delta * 0.18
    lowerPanelRef.current.rotation.y -= delta * 0.16

    upperPanelRef.current.position.y = THREE.MathUtils.lerp(
      upperPanelRef.current.position.y,
      0.5 + formation * 0.22,
      0.08,
    )
    lowerPanelRef.current.position.y = THREE.MathUtils.lerp(
      lowerPanelRef.current.position.y,
      -0.18 - formation * 0.1,
      0.08,
    )
    beaconRef.current.position.y = THREE.MathUtils.lerp(
      beaconRef.current.position.y,
      1.58 + Math.sin(state.clock.elapsedTime * 1.4) * 0.05,
      0.08,
    )
  })

  return (
    <Float speed={1.05} rotationIntensity={0.15} floatIntensity={0.3}>
      <group ref={groupRef}>
        <mesh ref={foundationRef} position={[0, -1.24, 0]}>
          <cylinderGeometry args={[1.5, 1.7, 0.22, 64]} />
          <meshPhysicalMaterial
            color="#1c1814"
            emissive="#2e241c"
            emissiveIntensity={0.18}
            metalness={0.68}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.34, 0.42, 1.9, 48]} />
          <meshPhysicalMaterial
            color="#f4ebde"
            emissive="#6e5635"
            emissiveIntensity={0.18}
            metalness={0.45}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        <mesh ref={lowerPanelRef} position={[0, -0.18, 0]} rotation={[-0.15, 0.45, 0.08]}>
          <boxGeometry args={[1.95, 0.12, 1.24]} />
          <meshPhysicalMaterial
            color="#fbf3e9"
            emissive="#5e4428"
            emissiveIntensity={0.08}
            metalness={0.42}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        <mesh ref={upperPanelRef} position={[0, 0.5, 0]} rotation={[0.24, -0.4, -0.08]}>
          <boxGeometry args={[1.78, 0.12, 1.1]} />
          <meshPhysicalMaterial
            color="#f7debd"
            emissive="#6f4d24"
            emissiveIntensity={0.12}
            metalness={0.5}
            roughness={0.11}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        <mesh ref={frameRef} position={[0, 1.04, 0]} rotation={[Math.PI / 2, 0, 0]} scale={1.2}>
          <torusGeometry args={[1.08, 0.085, 24, 200]} />
          <meshPhysicalMaterial
            color="#f1c791"
            emissive="#f1c791"
            emissiveIntensity={0.26}
            metalness={0.92}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        <mesh position={[0, 1.04, 0]} scale={1.36}>
          <sphereGeometry args={[0.92, 40, 40]} />
          <MeshDistortMaterial
            color="#f3cf9f"
            transparent
            opacity={0.18}
            emissive="#f3cf9f"
            emissiveIntensity={0.16}
            metalness={0.65}
            roughness={0.08}
            distort={0.12}
            speed={0.9}
          />
        </mesh>

        <mesh ref={beaconRef} position={[0, 1.58, 0]}>
          <octahedronGeometry args={[0.28, 1]} />
          <meshPhysicalMaterial
            color="#fff4e5"
            emissive="#f1c791"
            emissiveIntensity={0.65}
            metalness={0.64}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        <mesh position={[0, 1.58, 0]} scale={1.8}>
          <torusGeometry args={[0.28, 0.018, 20, 120]} />
          <meshPhysicalMaterial
            color="#fff4e5"
            transparent
            opacity={0.5}
            metalness={0.88}
            roughness={0.08}
          />
        </mesh>
      </group>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#090909']} />
      <fog attach="fog" args={['#090909', 9, 20]} />

      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 4]} intensity={2.4} color="#fff4e8" />
      <directionalLight position={[-5, -3, 2]} intensity={1.1} color="#9cb8ff" />
      <spotLight position={[0, 6, 4]} intensity={2.2} angle={0.45} penumbra={1} color="#ffd59f" />

      <Environment preset="city" />

      <ScrollControls pages={12} damping={0.12}>
        <PremiumObject />

        <Scroll html style={{ width: '100%' }}>
          <main className="page-scroll">
            <div className="stage-shell" aria-hidden="true">
              <div className="stage-ring" />
              <div className="stage-ring stage-ring-secondary" />
              <div className="stage-glow" />
              <div className="stage-badge-list">
                {stagePillars.map((item) => (
                  <span key={item} className="stage-badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <section className="section hero-section" id="top">
              <div className="section-frame hero-frame">
                <motion.div
                  className="hero-copy"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                >
                  <span className="eyebrow">Boutique digital studio</span>
                  <h1 className="hero-title">Nanhu Interactive</h1>
                  <p className="hero-subtitle">
                    We build websites for premium service brands that want to look worth more, earn trust faster, and make a
                    USD 3K-5K website feel like a smart business decision instead of a design expense.
                  </p>

                  <div className="cta-row">
                    <a className="primary-btn" href="#contact">
                      Book a discovery call
                    </a>
                    <a className="secondary-btn" href="#services">
                      See what is included
                    </a>
                  </div>

                  <div className="hero-metrics">
                    <div className="metric-card">
                      <strong>Charge with more confidence</strong>
                      <span>A better website helps your own pricing feel easier to justify to serious buyers.</span>
                    </div>
                    <div className="metric-card">
                      <strong>Look established fast</strong>
                      <span>Sharper trust cues make prospects feel like they are dealing with a credible business.</span>
                    </div>
                    <div className="metric-card">
                      <strong>Built to close, not decorate</strong>
                      <span>Every section has a job: explain value, remove doubt, and move the client forward.</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            <section className="section section-center">
              <div className="section-frame section-frame-wide">
                <div className="section-copy centered-copy">
                  <p className="section-label">Built for high-trust offers</p>
                  <div className="trust-marquee">
                    <div className="trust-track">
                      {trustMarks.concat(trustMarks).map((item, index) => (
                        <span key={`${item}-${index}`}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div className="proof-grid">
                    {proofCards.map((item) => (
                      <article key={item.label} className="proof-card">
                        <span className="proof-label">{item.label}</span>
                        <strong>{item.value}</strong>
                        <p>{item.detail}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="section section-left" id="services">
              <div className="section-frame">
                <div className="section-copy elevated-card">
                  <p className="section-label">Why clients hire us</p>
                  <h2 className="heading-lg">Your website should make your offer feel easier to trust and easier to buy.</h2>
                  <p className="body-copy">
                    If the site feels generic, your business feels generic. We help service brands look more credible online,
                    communicate more clearly, and remove the visual friction that quietly costs inquiries.
                  </p>
                  <ul className="value-list">
                    <li>Premium art direction without bloated agency overhead</li>
                    <li>Sharper messaging so customers understand the value faster</li>
                    <li>Motion and polish that elevate the brand instead of distracting from it</li>
                  </ul>
                </div>
                <div className="stage-column" />
              </div>
            </section>

            <section className="section section-right">
              <div className="section-frame">
                <div className="stage-column" />
                <div className="section-copy">
                  <p className="section-label">Signature scope</p>
                  <div className="pricing-card">
                    <div className="price-topline">Most projects land between</div>
                    <div className="price-value">USD 3,000 - 5,000</div>
                    <p className="body-copy">
                      You are not paying for pages alone. You are paying for the strategic layer beneath them: how your site
                      frames the offer, signals quality, and turns your link into something that supports better pricing.
                    </p>
                    <ul className="investment-list">
                      {investmentReasons.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="pricing-note">
                      Positioning, page structure, premium UI, meaningful motion, responsive build, and launch handoff.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="section section-center">
              <div className="section-frame section-frame-wide">
                <div className="section-copy centered-copy">
                  <p className="section-label">What the investment covers</p>
                  <h2 className="heading-lg">
                    This is the layer cake behind a website that feels worth more the longer you look at it.
                  </h2>
                  <div className="investment-grid">
                    {investmentCards.map((item) => (
                      <article key={item.title} className="investment-card">
                        <span className="investment-card-label">{item.label}</span>
                        <h3>{item.title}</h3>
                        <p>{item.copy}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="section section-left">
              <div className="section-frame">
                <div className="section-copy">
                  <p className="section-label">What you get</p>
                  <h2 className="heading-lg">A smaller studio experience with bigger-agency output.</h2>
                  <div className="service-grid">
                    {serviceCards.map((item) => (
                      <article key={item.title} className="service-card">
                        <h3>{item.title}</h3>
                        <p>{item.copy}</p>
                      </article>
                    ))}
                  </div>
                </div>
                <div className="stage-column" />
              </div>
            </section>

            <section className="section section-center">
              <div className="section-frame section-frame-wide">
                <div className="section-copy compare-wrap">
                  <p className="section-label">Why it costs more than a template</p>
                  <h2 className="heading-lg">
                    Cheap websites are cheaper only until they make a strong business look smaller than it is.
                  </h2>
                  <div className="compare-grid">
                    {comparisonCards.map((card) => (
                      <article
                        key={card.title}
                        className={`compare-card ${card.tone === 'highlight' ? 'compare-card-highlight' : ''}`}
                      >
                        <h3>{card.title}</h3>
                        <ul className="compare-list">
                          {card.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="section section-right" id="process">
              <div className="section-frame">
                <div className="stage-column" />
                <div className="section-copy elevated-card">
                  <p className="section-label">Process</p>
                  <h2 className="heading-lg">Clear, founder-friendly, and built to keep momentum high.</h2>
                  <div className="process-list">
                    {processSteps.map((item) => (
                      <div key={item.step} className="process-step">
                        <span className="process-index">{item.step}</span>
                        <div>
                          <h3>{item.title}</h3>
                          <p>{item.copy}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="section section-left" id="about">
              <div className="section-frame">
                <div className="section-copy founder-card">
                  <p className="section-label">Founder</p>
                  <div className="founder-header">
                    <div className="founder-avatar">NI</div>
                    <div>
                      <h2 className="heading-lg founder-name">Founder-led by Nan Hu</h2>
                      <p className="founder-role">Creative strategy, design systems, and development direction</p>
                    </div>
                  </div>
                  <p className="body-copy">
                    Nanhu Interactive exists for businesses that have already done the hard work of building a strong offer and
                    now need a website that finally matches the quality of that work. The studio blends strategy, visual taste,
                    and front-end execution so your site feels intentional from the first second to the final CTA.
                  </p>
                  <p className="body-copy">
                    The goal is simple: make your business easier to trust, easier to remember, and easier to choose.
                  </p>
                </div>
                <div className="stage-column" />
              </div>
            </section>

            <section className="section section-center" id="faq">
              <div className="section-frame section-frame-wide">
                <div className="section-copy faq-wrap">
                  <p className="section-label">FAQ</p>
                  <h2 className="heading-lg">Questions serious clients usually ask before they inquire.</h2>
                  <div className="faq-grid">
                    {faqItems.map((item) => (
                      <article key={item.question} className="faq-card">
                        <h3>{item.question}</h3>
                        <p>{item.answer}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="section final-section" id="contact">
              <div className="section-frame section-frame-wide">
                <div className="section-copy final-cta">
                  <p className="section-label">Ready when you are</p>
                  <h2 className="heading-lg">If your business deserves a stronger first impression, let us build it.</h2>
                  <p className="body-copy final-copy">
                    Nanhu Interactive creates premium websites for businesses that want to look worth more, feel more trusted,
                    and convert with more confidence.
                  </p>
                  <div className="cta-row">
                    <a className="primary-btn" href="mailto:hello@nanhuinteractive.com">
                      Start your project
                    </a>
                    <a className="secondary-btn" href="mailto:hello@nanhuinteractive.com">
                      hello@nanhuinteractive.com
                    </a>
                  </div>
                </div>
              </div>
            </section>

            <section className="section footer-section" id="footer">
              <div className="section-frame section-frame-wide">
                <footer className="site-footer site-footer-expanded">
                  <div className="footer-brand">
                    <div className="footer-mark">NI</div>
                    <div>
                      <strong>Nanhu Interactive</strong>
                      <p>
                        Premium websites for ambitious businesses that want a sharper first impression, more trust, and a
                        digital presence that feels worth more.
                      </p>
                    </div>
                  </div>

                  <div className="footer-grid">
                    <div className="footer-column">
                      <h3>Company</h3>
                      <a href="#about">About</a>
                      <a href="#services">Services</a>
                      <a href="#process">Process</a>
                      <a href="#contact">Contact</a>
                    </div>

                    <div className="footer-column">
                      <h3>Resources</h3>
                      <a href="#faq">FAQ</a>
                      <a href="#services">Pricing</a>
                      <a href="#top">Project brief</a>
                      <a href="mailto:hello@nanhuinteractive.com">Email us</a>
                    </div>

                    <div className="footer-column">
                      <h3>Legal</h3>
                      <a href="#footer">Terms</a>
                      <a href="#footer">Policy</a>
                      <a href="#footer">Privacy</a>
                      <a href="#footer">Cookies</a>
                    </div>
                  </div>

                  <div className="footer-meta">
                    <span>Founder-led studio</span>
                    <span>Worldwide remote</span>
                    <span>Projects typically USD 3K-5K</span>
                    <span>© 2026 Nanhu Interactive</span>
                  </div>
                </footer>
              </div>
            </section>
          </main>
        </Scroll>
      </ScrollControls>

      <EffectComposer enableNormalPass={false}>
        <Bloom luminanceThreshold={0.65} intensity={0.65} mipmapBlur />
        <Noise opacity={0.03} blendFunction={BlendFunction.OVERLAY} />
      </EffectComposer>
    </>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand-lockup" href="#top">
          <span className="brand-mark">NI</span>
          <span>Nanhu Interactive</span>
        </a>

        <nav className="header-nav">
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
        </nav>

        <a className="header-cta" href="#contact">
          Get proposal
        </a>
      </header>

      <Canvas
        camera={{ position: [0, 0, 8], fov: 42 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}

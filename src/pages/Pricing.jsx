import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import {
  Check,
  ArrowRight,
  MessageCircle,
  X,
  Globe,
  Smartphone,
  ShoppingBag,
  Palette,
  Code2,
  Users,
  Cloud,
  Megaphone,
} from "lucide-react"

const PHONE = "919898194788"


/* =========================================================
   DATA
========================================================= */

const trustStats = [
  { value: "50+", label: "Projects" },
  { value: "35+", label: "Clients" },
  { value: "95%", label: "Success Rate" },
  { value: "24h", label: "Response" },
]

const christmasOffer = [
  "7 Page Professional Website",
  "FREE Hosting (1 Year)",
  "FREE Premium Domain (1 Year)",
  "1 FREE Service",
  "Mobile Responsive",
  "SEO Ready",
]

const plans = [
  {
    name: "Website Development",
    price: "₹7,999",
    tag: "Starter",
    desc: "Perfect for small businesses & startups",
    features: ["Responsive Design", "5 Pages", "Contact Form", "Basic SEO", "WhatsApp Integration"],
  },
  {
    name: "Business Website",
    price: "₹14,999",
    tag: "Most Popular",
    popular: true,
    desc: "Ideal for growing businesses",
    features: ["10+ Pages", "Premium Design", "Blog System", "Advanced SEO", "Performance Optimization"],
  },
  {
    name: "E-Commerce Store",
    price: "₹24,999",
    tag: "Advanced",
    desc: "Full-featured online store",
    features: ["Product Management", "Payment Gateway", "Cart System", "Admin Dashboard", "Mobile Responsive"],
  },
]

const services = [
  { icon: Globe, title: "Website Development", desc: "Fast, modern websites from landing pages to web apps." },
  { icon: Smartphone, title: "Mobile App Development", desc: "Cross-platform apps for iOS and Android." },
  { icon: ShoppingBag, title: "E-commerce Development", desc: "Online stores with payments and inventory." },
  { icon: Palette, title: "UI/UX Design", desc: "Research-driven design that converts." },
  { icon: Code2, title: "Custom Software", desc: "Software that automates your workflows." },
  { icon: Users, title: "Custom CRM", desc: "Leads, follow-ups and pipelines in one place." },
  { icon: Cloud, title: "SaaS Solutions", desc: "SaaS products from backend to billing." },
  { icon: Megaphone, title: "Digital Marketing", desc: "SEO, social media and Google Ads." },
]

const otherServices = [
  "Logo & Branding",
  "Website Redesign",
  "Maintenance & Support",
  "API Integration",
  "Hosting & Domain",
  "Business Automation",
]

const formServices = [
  ...services.map((s) => s.title),
  "Christmas Special Offer",
  ...otherServices,
  "Other (Tell us in details)",
]

const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "Just exploring",
]

const faqs = [
  { q: "How long does a project take?", a: "Typically 2–4 weeks depending on complexity." },
  { q: "Do you provide post-launch support?", a: "Yes, we offer 30-day free support after launch." },
  { q: "Can I customize a package?", a: "Yes, every package can be customized as per your requirement." },
  { q: "How is pricing decided for other services?", a: "Every other service is quoted after we understand your requirement. Share your details and we will send you a quote within 24 hours." },
  { q: "What is your payment process?", a: "50% advance to start, 50% on final delivery." },
]

const SNOW = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 2 + Math.random() * 4,
  opacity: 0.3 + Math.random() * 0.5,
  duration: 8 + Math.random() * 8,
  delay: -Math.random() * 16,
  sway: Math.round(Math.random() * 60 - 30),
}))


/* =========================================================
   SNOWFLAKE SVG
========================================================= */

const SF_ARMS = Array.from({ length: 6 }, (_, i) => i * 60)
const SF_BRANCHES = [[0.4, 0.22], [0.7, 0.16]]
const SF_STAR = Array.from({ length: 12 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 6
  const r = i % 2 ? 5 : 12
  return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`
}).join(" ")

function Arms({ length, color, width }) {
  return (
    <g stroke={color} strokeWidth={width} strokeLinecap="round" fill="none">
      {SF_ARMS.map((rot) => (
        <g key={rot} transform={`rotate(${rot} 100 100)`}>
          <line x1="100" y1="100" x2="100" y2={100 - length} />
          {SF_BRANCHES.map(([p, l]) => {
            const y = 100 - length * p
            const L = length * l
            return (
              <g key={p}>
                <line x1="100" y1={y} x2={100 - L} y2={y - L} />
                <line x1="100" y1={y} x2={100 + L} y2={y - L} />
              </g>
            )
          })}
        </g>
      ))}
    </g>
  )
}

function SnowflakeArt() {
  return (
    <svg className="xo-flake" viewBox="0 0 200 200" aria-hidden="true">
      <circle
        cx="100"
        cy="100"
        r="94"
        fill="none"
        stroke="#d4b06a"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="0.1 8"
        opacity="0.7"
      />
      <g className="xo-spin xo-spin--rev" opacity="0.5">
        <g transform="rotate(30 100 100)">
          <Arms length={56} color="#8ab87a" width={1.6} />
        </g>
      </g>
      <g className="xo-spin">
        <Arms length={80} color="#d4b06a" width={2.2} />
      </g>
      <polygon points={SF_STAR} fill="#d4b06a" />
    </svg>
  )
}


/* =========================================================
   CSS
========================================================= */

const CSS = `
.pg {
  background: var(--sage);
  font-family: 'Jost', sans-serif;
  color: var(--ink);
  overflow-x: hidden;
}

.pg h1, .pg h2, .pg h3 { margin: 0; font-weight: 400; }
.pg p { margin: 0; }
.pg ul { list-style: none; margin: 0; padding: 0; }

.pw {
  max-width: 1180px;
  margin: 0 auto;
}

.p-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 9px;
  letter-spacing: 0.36em;
  text-transform: uppercase;
  color: var(--green2);
  border: 0.5px solid var(--sage3);
  background: rgba(228,237,225,0.6);
  padding: 6px 14px;
}

.p-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--green3);
  animation: pBlink 2s ease-in-out infinite;
}

@keyframes pBlink {
  0%,100% { opacity: 1; }
  50% { opacity: 0.25; }
}

.p-heading {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.06;
}

.p-heading em { color: var(--green2); }

.p-quote {
  font-size: 9px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #85621c;
}

.p-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 46px;
  padding: 0 24px;
  border: none;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-size: 10px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  text-decoration: none;
  background: var(--green);
  color: #fff;
  transition: background 0.3s, transform 0.3s;
}

.p-btn:hover {
  background: var(--ink);
  transform: translateY(-2px);
}

.p-btn--gold {
  background: #d4b06a;
  color: #0e1a0c;
}

.p-btn--gold:hover {
  background: #f0d596;
}

.p-btn:focus-visible,
.p-tabs button:focus-visible {
  outline: 2px solid var(--green2);
  outline-offset: 2px;
}

.p-check {
  display: inline-grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(106,170,94,0.16);
  color: var(--green2);
  flex-shrink: 0;
}

.p-feat li {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 11.5px;
  letter-spacing: 0.05em;
}


/* ===== TOP BENTO ===== */

.p-top {
  padding: 44px 48px 20px;
}

.p-bento {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.p-tile {
  background: #fff;
  border: 0.5px solid var(--sage3);
  padding: 26px;
}

.p-head {
  grid-column: span 2;
  grid-row: span 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 40px;
  background:
    radial-gradient(circle at 100% 0%, rgba(138,184,122,0.2), transparent 50%),
    #fff;
}

.p-h1 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300 !important;
  font-size: clamp(40px, 5vw, 66px);
  line-height: 1.06;
  margin-top: 20px !important;
}

.p-h1 em { color: var(--green2); }

.p-sub {
  font-size: 13px;
  letter-spacing: 0.06em;
  line-height: 1.9;
  color: var(--muted);
  max-width: 420px;
}

.p-stat {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 130px;
  background: var(--sage2);
}

.p-stat b {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 400;
  font-size: 48px;
  color: var(--green2);
  line-height: 1;
}

.p-stat small {
  font-size: 9px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--muted);
}


/* ===== CHRISTMAS OFFER TILE ===== */

.xo {
  grid-column: span 4;
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 32px;
  align-items: center;
  background: linear-gradient(120deg, #0e1a0c, #1a2e17);
  color: #fff;
  border: 1px solid rgba(212,176,106,0.45);
  padding: 34px 40px;
}

.xo-snow {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.xo-snow span {
  position: absolute;
  top: -10px;
  border-radius: 50%;
  background: #fff;
  animation: xoFall linear infinite;
}

@keyframes xoFall {
  0% { transform: translate3d(0, -10px, 0); }
  50% { transform: translate3d(var(--sway), 160px, 0); }
  100% { transform: translate3d(0, 340px, 0); }
}

.xo-flake {
  position: relative;
  width: 110px;
  height: 110px;
}

.xo-spin {
  transform-box: fill-box;
  transform-origin: center;
  animation: xoSpin 80s linear infinite;
}

.xo-spin--rev {
  animation-duration: 120s;
  animation-direction: reverse;
}

@keyframes xoSpin {
  to { transform: rotate(360deg); }
}

.xo-body { position: relative; }

.xo-tag {
  font-size: 9px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: #d4b06a;
}

.xo-h {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(30px, 3.4vw, 44px);
  margin: 8px 0 16px !important;
}

.xo-h em { color: #d4b06a; }

.xo .p-feat {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 22px;
}

.xo .p-feat li { color: rgba(255,255,255,0.8); }

.xo .p-check {
  background: rgba(212,176,106,0.16);
  color: #d4b06a;
}

.xo-side {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  text-align: center;
}

.xo-side small {
  font-size: 10px;
  letter-spacing: 0.08em;
  color: rgba(255,255,255,0.5);
}


/* ===== PLANS (TABS) ===== */

.p-plans {
  padding: 56px 48px;
}

.p-label {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 26px;
}

.p-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  background: #fff;
  border: 0.5px solid var(--sage3);
}

.p-tabs button {
  border: none;
  background: none;
  padding: 10px 18px;
  font-family: 'Jost', sans-serif;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
  cursor: pointer;
  transition: background 0.25s, color 0.25s;
}

.p-tabs button[aria-selected="true"] {
  background: var(--ink);
  color: var(--sage);
}

.p-panel {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  min-height: 340px;
  background: #fff;
  border: 0.5px solid var(--sage3);
}

.p-panel-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  padding: 44px;
  background: var(--sage2);
  border-right: 0.5px solid var(--sage3);
}

.p-panel-left.pop {
  background: #1a2e17;
  color: #fff;
}

.p-plan-tag {
  font-size: 9px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--green2);
}

.p-plan-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(32px, 3.4vw, 44px);
}

.p-plan-desc {
  font-size: 12px;
  letter-spacing: 0.05em;
  color: var(--muted);
}

.p-plan-price {
  font-family: 'Cormorant Garamond', serif;
  font-size: 64px;
  line-height: 1;
  color: var(--green2);
  margin-top: 10px;
}

.p-plan-from {
  font-size: 9px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--muted);
}

.p-panel-left.pop .p-plan-tag,
.p-panel-left.pop .p-plan-price { color: #d4b06a; }

.p-panel-left.pop .p-plan-desc,
.p-panel-left.pop .p-plan-from { color: rgba(255,255,255,0.55); }

.p-panel-right {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  padding: 44px;
}

.p-panel-right .p-feat {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 20px;
}

.p-panel-right .p-feat li {
  font-size: 13px;
  color: var(--ink);
}

.p-panel-right .p-btn { align-self: flex-start; }


/* ===== SERVICES BENTO ===== */

.p-svc {
  padding: 0 48px 56px;
}

.p-sb {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.p-s {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 24px;
  background: #fff;
  border: 0.5px solid var(--sage3);
  transition: transform 0.3s, box-shadow 0.3s;
}

.p-s:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 44px rgba(61,110,56,0.1);
}

.p-s-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  background: var(--sage2);
  color: var(--green);
}

.p-s h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
}

.p-s p {
  font-size: 11.5px;
  letter-spacing: 0.04em;
  line-height: 1.7;
  color: var(--muted);
}

.p-s--dark {
  background: #1a2e17;
  color: #fff;
  border: none;
}

.p-s--dark .p-s-icon {
  background: rgba(212,176,106,0.14);
  color: #d4b06a;
}

.p-s--dark p { color: rgba(255,255,255,0.6); }
.p-s--dark .p-quote { color: #d4b06a; }

.p-s--wide {
  grid-column: span 2;
  background: #faf7ed;
  border-color: rgba(184,138,59,0.4);
}

.p-s--any {
  grid-column: span 2;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: 1px dashed #b88a3b;
}

.p-s--any p {
  font-family: 'Cormorant Garamond', serif;
  font-size: 24px;
  color: var(--ink);
  letter-spacing: 0;
  line-height: 1.2;
}

.p-s--any em { color: #b88a3b; }


/* ===== FORM + FAQ ===== */

.p-lower {
  padding: 0 48px 64px;
}

.p-lb {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  gap: 16px;
}

.p-lb .p-tile { padding: 34px; }

.p-faq-tile { background: var(--sage2) !important; }

.p-lb h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 3vw, 38px);
  margin-bottom: 8px !important;
}

.p-lb h2 em { color: var(--green2); }

.p-lead {
  font-size: 12px;
  letter-spacing: 0.06em;
  line-height: 1.8;
  color: var(--muted);
  margin-bottom: 22px !important;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.form-field label {
  font-size: 8.5px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--muted);
}

.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  padding: 12px 14px;
  border: 0.5px solid var(--sage3);
  background: #fff;
  color: var(--ink);
  outline: none;
  border-radius: 0;
  font-family: 'Jost', sans-serif;
  font-size: 13px;
}

.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  border-color: var(--green3);
}

.form-field textarea {
  min-height: 110px;
  resize: vertical;
}

.form-full,
.form-submit {
  grid-column: 1 / -1;
}

.form-submit {
  padding: 14px 28px;
  background: var(--ink);
  color: #fff;
  font-family: 'Jost', sans-serif;
  font-size: 10px;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: background 0.3s;
}

.form-submit:hover { background: var(--green); }

.faq-item { border-bottom: 0.5px solid var(--sage3); }

.faq-q {
  width: 100%;
  background: none;
  border: none;
  padding: 18px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  color: var(--ink);
  text-align: left;
}

.faq-q span:last-child {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  line-height: 0.8;
  color: #b88a3b;
}

.faq-a {
  font-size: 11.5px;
  letter-spacing: 0.06em;
  line-height: 1.9;
  color: var(--muted);
  overflow: hidden;
}

.faq-a > div { padding-bottom: 18px; }


/* ===== CTA ===== */

.cta-band {
  padding: 56px 48px;
  background: #1a2e17;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
}

.cta-band-h {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(26px, 3.5vw, 44px);
  color: #fff;
  line-height: 1.1;
}

.cta-band-h em { color: #d4b06a; }

.cta-band-p {
  font-size: 11px;
  letter-spacing: 0.1em;
  color: rgba(255,255,255,0.45);
  margin-top: 8px !important;
}

.toast {
  position: fixed;
  bottom: 28px;
  right: 28px;
  background: var(--ink);
  color: #fff;
  font-size: 11px;
  letter-spacing: 0.1em;
  padding: 14px 20px;
  border-left: 3px solid #d4b06a;
  z-index: 999;
  display: flex;
  align-items: center;
  gap: 10px;
}


/* ===== RESPONSIVE ===== */

@media (max-width: 980px) {
  .p-top, .p-plans { padding-left: 24px; padding-right: 24px; }
  .p-svc, .p-lower { padding-left: 24px; padding-right: 24px; }

  .p-bento { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .xo { grid-column: span 2; grid-template-columns: 1fr; }

  .p-panel, .p-lb { grid-template-columns: 1fr; }
  .p-panel-left { border-right: none; border-bottom: 0.5px solid var(--sage3); }

  .p-sb { grid-template-columns: repeat(2, minmax(0, 1fr)); }

  .cta-band {
    padding: 44px 24px;
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .p-top, .p-plans, .p-svc, .p-lower { padding-left: 16px; padding-right: 16px; }

  .p-head { padding: 28px; }
  .xo { padding: 28px 24px; }

  .p-panel-left, .p-panel-right, .p-lb .p-tile { padding: 26px; }
  .p-panel-right .p-feat { grid-template-columns: 1fr; }

  .p-sb { grid-template-columns: 1fr; }
  .p-s--wide, .p-s--any { grid-column: auto; }

  .form-grid { grid-template-columns: 1fr; }

  .toast { left: 16px; right: 16px; bottom: 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .p-dot, .xo-snow span, .xo-spin { animation: none; }
  .p-btn, .p-s { transition: none; }
}
`


/* =========================================================
   HELPERS
========================================================= */

const FadeIn = ({ children, delay = 0, y = 24, className }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function CheckDot() {
  return (
    <span className="p-check">
      <Check size={9} strokeWidth={3} />
    </span>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="faq-item">
      <button
        className="faq-q"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <span>{open ? <X size={14} /> : "+"}</span>
      </button>

      <motion.div
        className="faq-a"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      >
        <div>{a}</div>
      </motion.div>
    </div>
  )
}


/* =========================================================
   PAGE
========================================================= */

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  service: "Website Development",
  timeline: "As soon as possible",
  details: "",
}

export default function Pricing() {
  const [form, setForm] = useState(emptyForm)
  const [activePlan, setActivePlan] = useState(1)
  const [toast, setToast] = useState(false)

  const plan = plans[activePlan]

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const openWhatsApp = (service) => {
    const msg = encodeURIComponent(
      `Hello Zenovate Technologies,\n\nI am interested in: ${service}\n\nPlease share more details.`
    )
    window.open(`https://wa.me/${PHONE}?text=${msg}`, "_blank")
  }

  const claimChristmasOffer = () => {
    const msg = encodeURIComponent(
      `Hello,\nI'm interested in your Christmas Special Website Offer.\nPlease share more details.`
    )
    window.open(`https://wa.me/${PHONE}?text=${msg}`, "_blank")
  }

  const onTabKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault()
      const dir = e.key === "ArrowRight" ? 1 : -1
      const next = (activePlan + dir + plans.length) % plans.length
      setActivePlan(next)
      document.getElementById(`plan-tab-${next}`)?.focus()
    }
  }

  const submitForm = (e) => {
    e.preventDefault()

    const msg = encodeURIComponent(
      `New Project Inquiry — Zenovate Technologies

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}
Timeline: ${form.timeline}

Project Details:
${form.details}`
    )

    window.open(`https://wa.me/${PHONE}?text=${msg}`, "_blank")

    setForm(emptyForm)
    setToast(true)
    setTimeout(() => setToast(false), 3000)
  }

  return (
    <>
      <style>{CSS}</style>

      <div className="pg">

        {/* ================= TOP BENTO ================= */}

        <section className="p-top">
          <motion.div
            className="pw p-bento"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="p-tile p-head">
              <div>
                <div className="p-eyebrow">
                  <span className="p-dot" />
                  Zenovate Pricing
                </div>

                <h1 className="p-h1">
                  Transparent Pricing.<br />
                  <em>Tailored Solutions.</em>
                </h1>
              </div>

              <p className="p-sub">
                Choose a starting package or tell us what you need. Every other
                service is quoted for your requirement.
              </p>
            </div>

            {trustStats.map((s) => (
              <div className="p-tile p-stat" key={s.label}>
                <small>{s.label}</small>
                <b>{s.value}</b>
              </div>
            ))}

            {/* Christmas offer */}

            <div className="xo">
              <div className="xo-snow" aria-hidden="true">
                {SNOW.map((f) => (
                  <span
                    key={f.id}
                    style={{
                      left: `${f.left}%`,
                      width: `${f.size}px`,
                      height: `${f.size}px`,
                      opacity: f.opacity,
                      animationDuration: `${f.duration}s`,
                      animationDelay: `${f.delay}s`,
                      "--sway": `${f.sway}px`,
                    }}
                  />
                ))}
              </div>

              <SnowflakeArt />

              <div className="xo-body">
                <span className="xo-tag">Limited Time Offer</span>

                <h2 className="xo-h">
                  Christmas <em>Special Offer</em>
                </h2>

                <ul className="p-feat">
                  {christmasOffer.map((f) => (
                    <li key={f}>
                      <CheckDot />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="xo-side">
                <button className="p-btn p-btn--gold" onClick={claimChristmasOffer}>
                  <MessageCircle size={14} />
                  Claim Offer
                </button>
                <small>Offer valid for a limited time only</small>
              </div>
            </div>
          </motion.div>
        </section>


        {/* ================= PLANS ================= */}

        <section className="p-plans">
          <div className="pw">
            <FadeIn className="p-label">
              <h2 className="p-heading">
                Starter <em>packages</em>
              </h2>

              <div className="p-tabs" role="tablist" aria-label="Pricing plans" onKeyDown={onTabKey}>
                {plans.map((p, i) => (
                  <button
                    key={p.name}
                    id={`plan-tab-${i}`}
                    role="tab"
                    aria-selected={activePlan === i}
                    aria-controls="plan-panel"
                    tabIndex={activePlan === i ? 0 : -1}
                    onClick={() => setActivePlan(i)}
                  >
                    {p.tag}
                  </button>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div
                className="p-panel"
                id="plan-panel"
                role="tabpanel"
                aria-labelledby={`plan-tab-${activePlan}`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`l-${activePlan}`}
                    className={`p-panel-left${plan.popular ? " pop" : ""}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <span className="p-plan-tag">
                      {plan.tag}{plan.popular ? " · Best Value" : ""}
                    </span>
                    <h3 className="p-plan-name">{plan.name}</h3>
                    <p className="p-plan-desc">{plan.desc}</p>
                    <div className="p-plan-price">{plan.price}</div>
                    <span className="p-plan-from">Starting From</span>
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`r-${activePlan}`}
                    className="p-panel-right"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 }}
                  >
                    <ul className="p-feat">
                      {plan.features.map((f) => (
                        <li key={f}>
                          <CheckDot />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <button
                      className={`p-btn${plan.popular ? " p-btn--gold" : ""}`}
                      onClick={() => openWhatsApp(plan.name)}
                    >
                      <MessageCircle size={14} />
                      Discuss on WhatsApp
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </FadeIn>
          </div>
        </section>


        {/* ================= SERVICES ================= */}

        <section className="p-svc">
          <div className="pw">
            <FadeIn className="p-label">
              <h2 className="p-heading">
                Every service, <em>quoted for you</em>
              </h2>
              <span className="p-quote">Custom quote in 24 hours</span>
            </FadeIn>

            <div className="p-sb">
              {services.map((s, i) => (
                <FadeIn
                  key={s.title}
                  delay={i * 0.05}
                  className={`p-s${i === 0 ? " p-s--dark" : ""}${i === 5 ? " p-s--wide" : ""}`}
                >
                  <div className="p-s-icon">
                    <s.icon size={20} strokeWidth={1.6} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="p-quote">Custom Quote</span>
                </FadeIn>
              ))}

              <FadeIn delay={0.4} className="p-s p-s--any">
                <p>
                  Don't see yours? <em>We build any service.</em>
                </p>
                <button
                  className="p-btn"
                  onClick={() => openWhatsApp("A custom service")}
                >
                  <MessageCircle size={14} />
                  Ask Us
                </button>
              </FadeIn>
            </div>
          </div>
        </section>


        {/* ================= FORM + FAQ ================= */}

        <section className="p-lower">
          <div className="pw p-lb">
            <FadeIn className="p-tile">
              <h2>
                Need Something <em>Custom?</em>
              </h2>
              <p className="p-lead">
                Tell us your requirement and we will connect with you on WhatsApp within 24 hours.
              </p>

              <form className="form-grid" onSubmit={submitForm}>
                <div className="form-field">
                  <label htmlFor="pf-name">Your Name</label>
                  <input id="pf-name" name="name" placeholder="John Doe" value={form.name} onChange={update} required />
                </div>

                <div className="form-field">
                  <label htmlFor="pf-email">Email Address</label>
                  <input id="pf-email" name="email" type="email" placeholder="john@company.com" value={form.email} onChange={update} required />
                </div>

                <div className="form-field">
                  <label htmlFor="pf-phone">Phone Number</label>
                  <input id="pf-phone" name="phone" placeholder="+91 98765 43210" value={form.phone} onChange={update} required />
                </div>

                <div className="form-field">
                  <label htmlFor="pf-service">Service Required</label>
                  <select id="pf-service" name="service" value={form.service} onChange={update}>
                    {formServices.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="form-field form-full">
                  <label htmlFor="pf-timeline">Project Timeline</label>
                  <select id="pf-timeline" name="timeline" value={form.timeline} onChange={update}>
                    {timelines.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="form-field form-full">
                  <label htmlFor="pf-details">Project Details</label>
                  <textarea id="pf-details" name="details" placeholder="Tell us about your project..." value={form.details} onChange={update} />
                </div>

                <button type="submit" className="form-submit">
                  <MessageCircle size={15} />
                  Send Inquiry on WhatsApp
                </button>
              </form>
            </FadeIn>

            <FadeIn delay={0.1} className="p-tile p-faq-tile">
              <h2>
                Common <em>Questions</em>
              </h2>

              {faqs.map((item) => (
                <FaqItem key={item.q} q={item.q} a={item.a} />
              ))}
            </FadeIn>
          </div>
        </section>


        {/* ================= CTA ================= */}

        <FadeIn>
          <section className="cta-band">
            <div>
              <div className="cta-band-h">
                Ready to build something<br />
                <em>remarkable?</em>
              </div>
              <p className="cta-band-p">
                Let's turn your idea into a powerful digital product.
              </p>
            </div>

            <a
              href={`https://wa.me/${PHONE}`}
              target="_blank"
              rel="noreferrer"
              className="p-btn p-btn--gold"
            >
              Get Free Consultation <ArrowRight size={14} />
            </a>
          </section>
        </FadeIn>


        {/* ================= TOAST ================= */}

        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
            >
              <Check size={14} /> Inquiry sent! We'll contact you shortly.
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </>
  )
}
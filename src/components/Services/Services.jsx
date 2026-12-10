import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Globe,
  Smartphone,
  ShoppingBag,
  Palette,
  Code2,
  Users,
  Cloud,
  Megaphone,
  Sparkles,
  ArrowRight,
} from 'lucide-react'


/* =========================================================
   SERVICES
========================================================= */

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    desc: 'Pixel-perfect, blazing-fast websites built with modern frameworks. From landing pages to full-stack web apps.',
    tags: ['React', 'Next.js', 'Node.js'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native-quality cross-platform apps for iOS and Android, built with React Native for a seamless experience.',
    tags: ['React Native', 'iOS', 'Android'],
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce Development',
    desc: 'High-converting online stores with seamless payment integrations, inventory management, and analytics.',
    tags: ['Shopify', 'WooCommerce', 'Custom'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Research-driven design that balances aesthetic excellence with frictionless usability and conversion.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
  {
    icon: Code2,
    title: 'Custom Software',
    desc: 'Bespoke business software engineered to automate your workflows, reduce overhead, and scale with you.',
    tags: ['Python', 'Databases', 'APIs'],
  },
  {
    icon: Users,
    title: 'Custom CRM',
    desc: 'A CRM built around how your team sells: leads, follow-ups, pipelines and reports in one place.',
    tags: ['Lead Management', 'Automation', 'Reports'],
  },
  {
    icon: Cloud,
    title: 'SaaS Solutions',
    desc: 'End-to-end SaaS product development, from architecture and backend to billing and customer dashboards.',
    tags: ['Multi-tenant', 'Stripe', 'AWS'],
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    desc: 'SEO, social media and performance ads that bring the right customers to your website and keep them coming back.',
    tags: ['SEO', 'Social Media', 'Google Ads'],
  },
]


/* Examples shown in the "any service" section */

const otherServices = [
  'Logo & Branding',
  'Website Redesign',
  'Maintenance & Support',
  'API Integration',
  'Hosting & Domain',
  'Business Automation',
]


/* =========================================================
   CSS
========================================================= */

const CSS = `
  .services {
    position: relative;
    background:
      radial-gradient(circle at 12% 10%, rgba(138,184,122,0.18), transparent 30%),
      radial-gradient(circle at 90% 70%, rgba(61,110,56,0.10), transparent 34%),
      var(--sage);
    padding: 110px 56px;
    overflow: hidden;
  }


  /* ===== HEADER ===== */

  .services__header {
    max-width: 760px;
    margin: 0 auto 64px;
    text-align: center;
    position: relative;
    z-index: 2;
  }

  .section-eyebrow {
    display: inline-block;
    font-family: 'Jost', sans-serif;
    font-weight: 400;
    font-size: 9px;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: var(--green2);
    border: 0.5px solid var(--sage3);
    background: rgba(228,237,225,0.7);
    padding: 7px 16px;
    margin-bottom: 22px;
  }

  .section-heading {
    font-family: 'Cormorant Garamond', serif;
    font-weight: 400;
    font-size: clamp(42px, 5vw, 68px);
    line-height: 1.05;
    color: var(--ink);
    margin: 0 0 22px;
    letter-spacing: 0.02em;
  }

  .gradient-text {
    color: var(--green2);
    font-style: italic;
  }

  .services__sub {
    font-family: 'Jost', sans-serif;
    font-weight: 300;
    font-size: 13px;
    letter-spacing: 0.1em;
    line-height: 2;
    color: var(--muted);
    max-width: 520px;
    margin: 0 auto;
  }


  /* ===== GRID ===== */

  .services__grid {
    max-width: 1280px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 22px;
    position: relative;
    z-index: 2;
  }


  /* ===== ARCH CARD ===== */

  .service-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 14px;
    background: rgba(255,255,255,0.6);
    border: 0.5px solid var(--sage3);
    padding: 30px 26px 28px;
    backdrop-filter: blur(12px);
    box-shadow: 0 20px 50px rgba(61,110,56,0.07);
    transition:
      border-color 0.35s,
      box-shadow 0.35s;
  }

  .service-card:hover {
    border-color: var(--gold);
    box-shadow: 0 28px 70px rgba(61,110,56,0.14);
  }

  .service-card__icon {
    width: 56px;
    height: 66px;
    display: grid;
    place-items: center;
    border-radius: 28px 28px 0 0;
    border: 1px solid rgba(184,138,59,0.55);
    background:
      linear-gradient(
        170deg,
        var(--cream) 0%,
        var(--sage2) 100%
      );
    color: var(--green);
    margin-bottom: 8px;
    transition:
      background 0.35s,
      color 0.35s;
  }

  .service-card:hover .service-card__icon {
    background: var(--green);
    color: var(--sage);
  }

  .service-card__number {
    position: absolute;
    top: 26px;
    right: 24px;
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 20px;
    color: var(--gold2);
  }

  .service-card__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 25px;
    font-weight: 400;
    line-height: 1.15;
    color: var(--ink);
    margin: 0;
    letter-spacing: 0.03em;
  }

  .service-card__desc {
    flex: 1;
    font-family: 'Jost', sans-serif;
    font-weight: 300;
    font-size: 12.5px;
    line-height: 1.9;
    letter-spacing: 0.05em;
    color: var(--muted);
    margin: 0;
  }

  .service-card__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .service-card__tag {
    font-family: 'Jost', sans-serif;
    font-size: 8.5px;
    font-weight: 400;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--green2);
    background: var(--sage2);
    border: 0.5px solid var(--sage3);
    padding: 6px 10px;
  }


  /* ===== ANY SERVICE SECTION ===== */

  .services__custom {
    position: relative;
    z-index: 2;
    max-width: 1280px;
    margin: 40px auto 0;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 36px;
    padding: 40px 44px;
    overflow: hidden;
    background:
      linear-gradient(
        150deg,
        var(--ink) 0%,
        #28492a 100%
      );
    border: 1px solid rgba(212,176,106,0.45);
    box-shadow:
      0 0 0 8px rgba(212,176,106,0.08),
      0 30px 70px rgba(30,58,26,0.18);
  }

  .services__custom::after {
    content: '';
    position: absolute;
    width: 320px;
    height: 320px;
    right: -110px;
    top: -150px;
    border-radius: 50%;
    border: 1px solid rgba(212,176,106,0.25);
    box-shadow: 0 0 0 40px rgba(212,176,106,0.04);
    pointer-events: none;
  }

  .services__custom-icon {
    width: 76px;
    height: 90px;
    display: grid;
    place-items: center;
    border-radius: 38px 38px 0 0;
    border: 1px solid rgba(212,176,106,0.6);
    background: rgba(240,245,238,0.06);
    color: var(--gold);
  }

  .services__custom-eyebrow {
    display: block;
    font-family: 'Jost', sans-serif;
    font-size: 9px;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 10px;
  }

  .services__custom-title {
    font-family: 'Cormorant Garamond', serif;
    font-weight: 400;
    font-size: clamp(28px, 3vw, 40px);
    line-height: 1.1;
    color: var(--sage);
    margin: 0 0 10px;
  }

  .services__custom-title em {
    color: var(--gold);
  }

  .services__custom-text {
    font-family: 'Jost', sans-serif;
    font-weight: 300;
    font-size: 13px;
    line-height: 1.85;
    letter-spacing: 0.05em;
    color: rgba(240,245,238,0.75);
    margin: 0 0 18px;
    max-width: 620px;
  }

  .services__custom-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .services__custom-list span {
    font-family: 'Jost', sans-serif;
    font-size: 8.5px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--gold);
    background: rgba(240,245,238,0.06);
    border: 0.5px solid rgba(212,176,106,0.4);
    padding: 6px 10px;
  }

  .services__custom-btn {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 28px;
    font-family: 'Jost', sans-serif;
    font-weight: 500;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink);
    background: var(--gold);
    text-decoration: none;
    white-space: nowrap;
    transition:
      background 0.3s,
      transform 0.3s;
  }

  .services__custom-btn:hover {
    background: var(--gold3);
    transform: translateY(-2px);
  }

  .services__custom-btn:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 3px;
  }


  /* ===== RESPONSIVE ===== */

  @media (max-width: 1100px) {
    .services__grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .services__custom {
      grid-template-columns: auto minmax(0, 1fr);
    }

    .services__custom-btn {
      grid-column: 1 / -1;
      justify-self: start;
    }
  }

  @media (max-width: 650px) {
    .services {
      padding: 80px 20px;
    }

    .services__grid {
      grid-template-columns: 1fr;
    }

    .services__custom {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 32px 24px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .service-card,
    .service-card__icon,
    .services__custom-btn {
      transition: none;
    }
  }
`


/* =========================================================
   ANIMATION
========================================================= */

const cardVariants = {
  hidden: { opacity: 0, y: 45 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}


/* =========================================================
   COMPONENT
========================================================= */

export default function Services({ limit }) {
  const items = limit ? services.slice(0, limit) : services

  return (
    <>
      <style>{CSS}</style>

      <section className="services" id="services">

        {/* Header */}

        <motion.div
          className="services__header"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">What We Do</span>

          <h2 className="section-heading">
            Services built for <br />
            <span className="gradient-text">ambitious brands</span>
          </h2>

          <p className="services__sub">
            Every service we offer is engineered to deliver measurable results —
            not just beautiful outputs.
          </p>
        </motion.div>


        {/* Cards */}

        <div className="services__grid">
          {items.map((s, i) => (
            <motion.article
              key={s.title}
              className="service-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <span className="service-card__number">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="service-card__icon">
                <s.icon size={22} strokeWidth={1.6} />
              </div>

              <h3 className="service-card__title">{s.title}</h3>

              <p className="service-card__desc">{s.desc}</p>

              <div className="service-card__tags">
                {s.tags.map((t) => (
                  <span key={t} className="service-card__tag">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>


        {/* Any type of service */}

        <motion.div
          className="services__custom"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="services__custom-icon">
            <Sparkles size={30} strokeWidth={1.5} />
          </div>

          <div>
            <span className="services__custom-eyebrow">
              Something else in mind?
            </span>

            <h3 className="services__custom-title">
              Any service you need, <em>we can build it</em>
            </h3>

            <p className="services__custom-text">
              Don't see your requirement above? Tell us what your business
              needs and our team will plan and deliver it for you, whatever
              the type of service.
            </p>

            <div className="services__custom-list">
              {otherServices.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <Link to="/contact" className="services__custom-btn">
            Tell Us Your Need
            <ArrowRight size={15} />
          </Link>
        </motion.div>

      </section>
    </>
  )
}
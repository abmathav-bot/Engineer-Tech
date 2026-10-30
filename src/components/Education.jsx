import { Fade, Tag } from './Text'
import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

/* ───────────────────────── SVG Icons ───────────────────────── */
// All icons use the same stroke-based style as the site's existing icons:
// stroke="currentColor", strokeWidth="1.8", strokeLinecap="round", strokeLinejoin="round"

const IC = ({ children, className = '' }) => (
  <svg
    width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
    className={className} aria-hidden="true"
  >
    {children}
  </svg>
)

// Robot / assembly
const IconRobot = () => (
  <IC>
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <rect x="8" y="7" width="8" height="4" rx="1" />
    <path d="M12 3v4" />
    <circle cx="12" cy="3" r="1" />
    <path d="M8 15h.01M16 15h.01" />
    <path d="M3 14H1M23 14h-2" />
  </IC>
)

// Sensor / lightning bolt
const IconSensor = () => (
  <IC>
    <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12.5L13 2z" />
  </IC>
)

// Code / terminal
const IconCode = () => (
  <IC>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </IC>
)

// Trophy
const IconTrophy = () => (
  <IC>
    <path d="M6 9H3.5a2.5 2.5 0 0 0 0 5H6" />
    <path d="M18 9h2.5a2.5 2.5 0 0 1 0 5H18" />
    <path d="M6 2h12v10a6 6 0 0 1-12 0V2z" />
    <path d="M9 22v-4M15 22v-4M9 22h6" />
  </IC>
)

// Circuit / zap (circuit basics)
const IconCircuit = () => (
  <IC>
    <path d="M2 12h4l2-6 4 12 2-6h4" />
  </IC>
)

// Target / project
const IconTarget = () => (
  <IC>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </IC>
)

// Chip / microcontroller
const IconChip = () => (
  <IC>
    <rect x="7" y="7" width="10" height="10" rx="1" />
    <path d="M7 9H4M7 12H4M7 15H4M17 9h3M17 12h3M17 15h3M9 7V4M12 7V4M15 7V4M9 17v3M12 17v3M15 17v3" />
  </IC>
)

// Wifi / IoT connectivity
const IconWifi = () => (
  <IC>
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <circle cx="12" cy="20" r="1" fill="currentColor" />
  </IC>
)

// Radio / antenna (sensor integration)
const IconAntenna = () => (
  <IC>
    <path d="M12 1v4" />
    <path d="M5.6 5.6 8.5 8.5" />
    <path d="M1 12h4" />
    <path d="M18.4 5.6 15.5 8.5" />
    <path d="M23 12h-4" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 15v8" />
    <path d="M9 23h6" />
  </IC>
)

// Bar chart / dashboard
const IconChart = () => (
  <IC>
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </IC>
)

// Shield / security
const IconShield = () => (
  <IC>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </IC>
)

// Network / industrial protocols
const IconNetwork = () => (
  <IC>
    <rect x="16" y="16" width="6" height="6" rx="1" />
    <rect x="2" y="16" width="6" height="6" rx="1" />
    <rect x="9" y="2" width="6" height="6" rx="1" />
    <path d="M5 16v-4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v4" />
    <path d="M12 8v3" />
  </IC>
)

/* ───────────────────────── Data ───────────────────────── */

const schoolProgram = {
  badge: 'School Students',
  level: 'Grades 6 – 12',
  title: 'Robotics Class',
  tagline: 'Build. Code. Compete.',
  description:
    'Our hands-on Robotics Class is designed for school students who are curious about how machines think and move. Students learn the fundamentals of mechanics, electronics, and programming while constructing real robots — no prior experience needed.',
  highlights: [
    {
      Icon: IconRobot,
      title: 'Robot Assembly',
      desc: 'Build wheeled and arm-based robots from scratch using beginner-friendly kits and 3D-printed parts.',
    },
    {
      Icon: IconSensor,
      title: 'Sensors & Actuators',
      desc: 'Explore ultrasonic sensors, IR modules, servo motors, and DC motors through guided experiments.',
    },
    {
      Icon: IconCode,
      title: 'Block & Python Coding',
      desc: 'Start with visual block programming and progress to real Python scripts to control your robot.',
    },
    {
      Icon: IconTrophy,
      title: 'Mini Competitions',
      desc: 'Showcase your robot in line-following, maze-solving, and obstacle-avoidance challenges.',
    },
    {
      Icon: IconCircuit,
      title: 'Circuit Basics',
      desc: 'Understand breadboard wiring, voltage, current, and basic circuit design in a safe environment.',
    },
    {
      Icon: IconTarget,
      title: 'Project-Based Learning',
      desc: 'Every batch ends with a self-chosen capstone robot project presented to peers and parents.',
    },
  ],
  cta: 'Enrol Your School',
  ctaHref: '/contact-us',
  gradient: 'from-[#eef4d0] to-[#f8fbe8] dark:from-[#1c2410] dark:to-[#111a08]',
}

const collegeProgram = {
  badge: 'College Students',
  level: 'UG / PG Engineering',
  title: 'Embedded Systems & IoT Workshop',
  tagline: 'From Chip to Cloud.',
  description:
    'A deep-dive workshop for engineering undergraduates and postgraduates covering the entire embedded IoT stack — from microcontroller programming and real-time firmware to cloud connectivity, dashboards, and industrial protocols.',
  highlights: [
    {
      Icon: IconChip,
      title: 'Microcontroller Programming',
      desc: 'Master STM32, ESP32, and Arduino families — peripherals, interrupts, timers, and low-power modes.',
    },
    {
      Icon: IconWifi,
      title: 'IoT Connectivity',
      desc: 'Connect devices over Wi-Fi, MQTT, HTTP REST APIs, and BLE to real cloud platforms (AWS IoT, Firebase).',
    },
    {
      Icon: IconAntenna,
      title: 'Sensor Integration',
      desc: 'Interface temperature, humidity, pressure, accelerometer, GPS, and gas sensors using I²C, SPI, and UART.',
    },
    {
      Icon: IconChart,
      title: 'Cloud Dashboards',
      desc: 'Build live monitoring dashboards with Node-RED, ThingSpeak, and Grafana for real-time data visualisation.',
    },
    {
      Icon: IconShield,
      title: 'Secure Firmware Design',
      desc: 'Implement OTA updates, encrypted communication (TLS/HTTPS), and secure boot fundamentals.',
    },
    {
      Icon: IconNetwork,
      title: 'Industrial Protocols',
      desc: 'Hands-on with Modbus RTU/TCP, CAN bus, and RS-485 used in real industrial automation scenarios.',
    },
  ],
  cta: 'Register for Workshop',
  ctaHref: '/contact-us',
  gradient: 'from-[#e8f4fb] to-[#f5faff] dark:from-[#0d1c26] dark:to-[#081118]',
}

/* ───────────────────────── Sub-components ───────────────────────── */

function ProgramCard({ program, index }) {
  const isSchool = index === 0
  const accentText = isSchool ? 'text-olive' : 'text-sky-600 dark:text-sky-400'
  const accentBadge = isSchool
    ? 'border-olive/50 bg-[#f4f7e8] text-olive dark:bg-[#1c2410]'
    : 'border-sky-400/50 bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
  const iconColor = isSchool ? 'text-olive' : 'text-sky-600 dark:text-sky-400'
  const iconBg = isSchool ? 'bg-olive/10' : 'bg-sky-500/10'

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease, delay: index * 0.15 }}
      className={`relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${program.gradient} p-8 md:p-12`}
    >
      {/* Decorative blob */}
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl ${isSchool ? 'bg-olive/10' : 'bg-sky-400/10'}`}
      />

      {/* Header */}
      <div className="mb-10">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className={`rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest ${accentBadge}`}>
            {program.badge}
          </span>
          <span className="rounded-full border border-line bg-paper/60 px-3.5 py-1 text-[11px] font-medium uppercase tracking-widest text-ink3">
            {program.level}
          </span>
        </div>
        <h2 className="headline mb-3 text-[clamp(2rem,5vw,3.5rem)] leading-tight">
          {program.title}
        </h2>
        <p className={`mb-4 text-lg font-medium ${accentText}`}>{program.tagline}</p>
        <p className="max-w-[70ch] text-[15px] leading-relaxed text-ink2">{program.description}</p>
      </div>

      {/* Highlights grid */}
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {program.highlights.map(({ Icon, title, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: 0.1 + i * 0.07 }}
            className="group rounded-2xl border border-line bg-paper/70 p-5 backdrop-blur-sm transition-colors hover:border-olive/40"
          >
            {/* Icon wrapper — matches the site's rounded icon style */}
            <span className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}>
              <Icon />
            </span>
            <h3 className="mb-1.5 text-[14px] font-semibold text-ink">{title}</h3>
            <p className="text-[13px] leading-relaxed text-ink2">{desc}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <a
        href={program.ctaHref}
        className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-medium text-[#f4f7e8] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${
          isSchool
            ? 'border-olive bg-olive hover:bg-olive2'
            : 'border-sky-600 bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:border-sky-500 dark:hover:bg-sky-400'
        }`}
      >
        {program.cta}
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">›</span>
      </a>
    </motion.section>
  )
}

/* ───────────────────────── Page ───────────────────────── */

export default function Education() {
  return (
    <main id="top" className="px-5 pb-24 pt-16 md:px-6 md:pb-32 md:pt-24">
      <div className="mx-auto max-w-[1200px]">

        {/* Page header */}
        <Fade>
          <Tag className="mb-5">Education</Tag>
          <h1 className="headline text-[clamp(3rem,7.5vw,6rem)]">Learning Programmes</h1>
          <p className="mt-7 max-w-[70ch] text-lg text-ink2">
            Engineer Tech brings practical technology education to students at every level — from
            school-level robotics to industry-grade embedded systems and IoT workshops for engineers.
          </p>
        </Fade>

        {/* Divider */}
        <div className="my-16 h-px bg-line" />

        {/* Programme cards */}
        <div className="flex flex-col gap-12">
          <ProgramCard program={schoolProgram} index={0} />
          <ProgramCard program={collegeProgram} index={1} />
        </div>

        {/* Bottom CTA strip */}
        <Fade delay={0.2}>
          <div className="mt-20 rounded-3xl border border-line bg-panel/60 px-8 py-10 text-center md:px-16 md:py-14">
            <h2 className="headline mb-4 text-[clamp(1.8rem,4vw,3rem)]">
              Want a custom programme for your institution?
            </h2>
            <p className="mx-auto mb-8 max-w-[55ch] text-[15px] text-ink2">
              We tailor workshops and classes to match your school's or college's curriculum, budget,
              and schedule. Get in touch and let's design something together.
            </p>
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full border border-olive bg-olive px-8 py-4 text-sm font-medium text-[#f4f7e8] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-olive2"
            >
              Talk to Us ›
            </a>
          </div>
        </Fade>

      </div>
    </main>
  )
}

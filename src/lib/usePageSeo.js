import { useEffect } from 'react'

const BASE_URL = 'https://www.engineertech.online'

const ROUTE_META = {
  '/': {
    title: 'Engineer Tech | Embedded IoT Systems and Software Solutions',
    description:
      'Engineer Tech is an engineer-led embedded IoT, hardware/PCB, and software company in Rajapalayam building web & mobile apps, Pulse, Bovest, Q-caller, and Robotics & IoT workshops.',
    canonical: `${BASE_URL}/`,
  },
  '/education': {
    title: 'Education — Robotics & Embedded IoT Workshops | Engineer Tech',
    description:
      'Hands-on Robotics classes for school students (Grades 6–12) and Embedded Systems & IoT workshops for college students (UG/PG) by Engineer Tech in Rajapalayam, Tamil Nadu.',
    canonical: `${BASE_URL}/education`,
  },
  '/contact-us': {
    title: 'Contact Us | Engineer Tech — Rajapalayam, Tamil Nadu',
    description:
      'Get in touch with Engineer Tech for web & mobile app development, custom PCB/hardware, Pulse, Bovest, Q-caller, Robotics & IoT workshops, careers, or collaborations.',
    canonical: `${BASE_URL}/contact-us`,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Engineer Tech',
    description:
      'Privacy Policy and intellectual property notice for Engineer Tech Embedded IoT Systems and Software Solutions, Rajapalayam.',
    canonical: `${BASE_URL}/privacy-policy`,
  },
}

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

export default function usePageSeo(path) {
  useEffect(() => {
    const meta = ROUTE_META[path] || ROUTE_META['/']
    document.title = meta.title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('link[rel="canonical"]', 'href', meta.canonical)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:url"]', 'content', meta.canonical)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
  }, [path])
}

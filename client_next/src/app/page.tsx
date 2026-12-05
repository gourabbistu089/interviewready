'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Target, BookOpen, TrendingUp, ArrowRight, Check, Zap, Star } from 'lucide-react';
import Footer from '@/components/layout/Footer';
import { API_URL } from '@/constants';

const features = [
  { icon: BookOpen,   title: 'Core CS Learning',   description: 'Notes and videos for OOP, Operating Systems, DBMS and Computer Networks, split into short modules.' },
  { icon: Target,     title: 'Practice Sheets',    description: 'DSA and SQL problems grouped by topic, with company tags, video solutions and notes.' },
  { icon: Zap,        title: 'AI Mock Interviews', description: 'Answer five questions for your role in your own words and get a score with feedback on each answer.' },
  { icon: TrendingUp, title: 'Progress Tracking',  description: 'Tick off modules and problems, star the tricky ones, and pick up where you left off.' },
];

type Counts = { problems: number; modules: number; sheets: number };
type RawTopic = { practiceTopics?: boolean; subTopics?: { questions?: unknown[] }[] };

/** Real content counts from the API, so the landing page never shows made-up numbers. */
function useContentCounts() {
  const [counts, setCounts] = useState<Counts | null>(null);
  useEffect(() => {
    if (!API_URL) return;
    Promise.all([
      fetch(`${API_URL}/topics`).then((r) => (r.ok ? r.json() : { topics: [] })),
      fetch(`${API_URL}/cheatsheets/languages`).then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([t, sheets]) => {
        const topics: RawTopic[] = t?.topics ?? [];
        const practice = topics.filter((x) => x.practiceTopics);
        const learning = topics.filter((x) => !x.practiceTopics);
        setCounts({
          problems: practice.reduce((n, x) => n + (x.subTopics ?? []).reduce((m, s) => m + (s.questions?.length ?? 0), 0), 0),
          modules: learning.reduce((n, x) => n + (x.subTopics?.length ?? 0), 0),
          sheets: Array.isArray(sheets) ? sheets.length : 0,
        });
      })
      .catch(() => setCounts(null));
  }, []);
  return counts;
}

const testimonials = [
  { name: 'Suraj',          role: 'Java Developer',     content: 'InterviewReady transformed my preparation strategy. The mock interviews felt incredibly realistic and helped me land my dream job!', avatar: 'https://media.licdn.com/dms/image/v2/D5603AQFgVxdZZEa5FA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1726981250295?e=1765411200&v=beta&t=GZsWlTAMXP3J8qO_dNmyFndp2DxpOvjmVijCqxppyVs', rating: 5, company: 'EPAM' },
  { name: 'Aryan Tanwar',   role: 'Software Engineer',  content: 'The progress tracking and personalized recommendations kept me motivated throughout my 3-month preparation journey.',              avatar: 'https://media.licdn.com/dms/image/v2/C5603AQHbvOHZE73WIA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1650973625475?e=1765411200&v=beta&t=L7Ta2CTS1xSh6AyloOATNHlgIhiRNLOM7nC8_De5Joc', rating: 5, company: 'Tummie' },
  { name: 'Shubham Jatav',  role: 'Software Developer', content: 'Comprehensive question bank with excellent explanations. The blog section provided invaluable industry insights.',                   avatar: 'https://media.licdn.com/dms/image/v2/D4D03AQEOYa6iEjj6cg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1693025423606?e=1765411200&v=beta&t=yqxaOTIYzP9tc962U4lwCZTOY1ns5d5tEdrALlSvvFU', rating: 5, company: 'Itellect Design Arena' },
];

const benefits = [
  'Core CS notes and videos', 'DSA and SQL practice sheets',
  'Company tags on problems', 'Star problems to revise later',
  'AI quizzes on any module', 'Cheatsheets for quick revision',
];

/** LinkedIn photo links expire, so fall back to initials when an avatar fails to load. */
function Avatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // The error can fire before hydration attaches onError, so also check once mounted.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  if (failed) {
    return (
      <div className="w-12 h-12 rounded-full mr-3 flex items-center justify-center text-sm font-bold" style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>
        {initials}
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={imgRef} src={src} alt={name} onError={() => setFailed(true)} className="w-12 h-12 rounded-full mr-3 object-cover" style={{ border: '0.5px solid var(--border)' }} />;
}

export default function HomePage() {
  const counts = useContentCounts();
  const stats = counts
    ? [
        { label: 'Practice problems',    value: counts.problems },
        { label: 'Learning modules',     value: counts.modules },
        { label: 'Cheatsheets',          value: counts.sheets },
        { label: 'Mock interview roles', value: 4 },
      ].filter((s) => s.value > 0)
    : [];

  return (
    <div className="min-h-screen overflow-hidden" style={{ background: 'var(--bg-base)' }}>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)', backgroundSize: '60px 60px' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 md:pt-10 lg:pt-8 lg:pb-16 w-full grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-10 lg:gap-12 items-center">
          <div className="text-left">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-6">
              <div
                className="inline-flex items-center px-4 py-2 rounded-full text-sm"
                style={{ background: 'var(--accent-dim)', border: '0.5px solid var(--accent-border)', color: 'var(--text-secondary)' }}
              >
                Free for students and freshers
              </div>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[2.75rem] sm:text-6xl md:text-7xl xl:text-[5.25rem] font-black mb-6 leading-[1.05]"
              style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
            >
              Master Your{' '}
              <span style={{ color: 'var(--accent)' }}>Dream Interview</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl mb-8 lg:mb-10 max-w-xl leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Transform your career with our AI-powered interview preparation platform. Practice with real questions, ace mock interviews, and land your dream job.
            </motion.p>

            {/* Buttons; on phones and tablets a small mascot sits to their right */}
            <div className="flex items-center gap-4">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3 sm:gap-4"
              >
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="flex">
                  <Link
                    href="/register"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl font-semibold text-base whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
                    style={{ background: 'var(--accent)', color: '#080808' }}
                  >
                    Start for free
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="flex">
                  <Link
                    href="/practice"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl font-semibold text-base whitespace-nowrap transition-colors duration-150"
                    style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '0.5px solid var(--border)' }}
                  >
                    Browse Questions
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}
                className="lg:hidden ml-auto w-[36%] max-w-[150px] sm:max-w-[170px] flex-shrink-0"
              >
                <div className="hero-float">
                  <Image
                    src="/illustrations/hero-boy-cutout.webp"
                    alt=""
                    aria-hidden
                    width={747}
                    height={1347}
                    sizes="170px"
                    className="w-full h-auto select-none"
                    draggable={false}
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Mascot (transparent cut-out), desktop — floats gently */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative mx-auto w-full max-w-[380px]"
          >
            <div className="hero-float">
              <Image
                src="/illustrations/hero-boy-cutout.webp"
                alt="A cheerful developer holding a laptop, with two friendly robots"
                width={747}
                height={1347}
                priority
                sizes="380px"
                className="w-full h-auto select-none"
                draggable={false}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24" style={{ background: 'var(--bg-surface)', borderTop: '0.5px solid var(--border)', borderBottom: '0.5px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-black mb-4"
              style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
            >
              Why Choose InterviewReady?
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base max-w-2xl mx-auto"
              style={{ color: 'var(--text-secondary)' }}
            >
              Our platform combines cutting-edge technology with expert insights to give you the competitive edge
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-xl transition-colors duration-150"
                  style={{ background: 'var(--bg-elevated)', border: '0.5px solid var(--border)' }}
                >
                  <Icon className="h-5 w-5 mb-4" style={{ color: 'var(--text-secondary)' }} />
                  <h3 className="text-base font-bold mb-2" style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}>{feature.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats — live counts from the API; hidden if the API is unreachable */}
      {stats.length > 0 && (
        <section className="py-16" style={{ background: 'var(--bg-elevated)', borderBottom: '0.5px solid var(--border)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="text-center p-6 rounded-xl"
                  style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)' }}
                >
                  <div className="text-3xl font-black mb-1" style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}>{stat.value}</div>
                  <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className="py-24" style={{ background: 'var(--bg-base)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl md:text-4xl font-black mb-8" style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}>
                Everything you need to succeed
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.07 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--accent-dim)', border: '0.5px solid var(--accent-border)' }}>
                      <Check className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                    </div>
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
              <div className="p-8 rounded-xl" style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)' }}>
                <h3 className="text-2xl font-bold mb-3" style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}>Rehearse out loud</h3>
                <p className="text-sm mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Pick Frontend, Backend, Full Stack or DSA. The AI interviewer asks five questions, scores each answer and tells you what to improve.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Frontend', 'Backend', 'Full Stack', 'DSA'].map((r) => (
                    <span key={r} className="px-3 py-1 rounded-lg text-xs" style={{ background: 'var(--bg-elevated)', border: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{r}</span>
                  ))}
                </div>
                <Link href="/mock-interview" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-opacity duration-150 hover:opacity-90" style={{ background: 'var(--accent)', color: '#080808' }}>
                  Try a mock interview <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24" style={{ background: 'var(--bg-surface)', borderTop: '0.5px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-black"
              style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
            >
              Success Stories
            </motion.h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-xl"
                style={{ background: 'var(--bg-elevated)', border: '0.5px solid var(--border)' }}
              >
                <div className="flex items-center mb-4">
                  <Avatar src={t.avatar} name={t.name} />
                  <div>
                    <div className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{t.name}</div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t.role}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--accent)' }}>{t.company}</div>
                  </div>
                </div>
                <div className="flex mb-3 gap-0.5">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4" style={{ color: '#fbbf24', fill: '#fbbf24' }} />)}
                </div>
                <p className="text-sm italic leading-relaxed" style={{ color: 'var(--text-secondary)' }}>&ldquo;{t.content}&rdquo;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

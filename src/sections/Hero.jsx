import { Download } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import TypingText from '../components/TypingText.jsx';
import ProfilePhoto from '../components/ProfilePhoto.jsx';
import Logo from '../components/Logo.jsx';
import { useLang } from '../context.jsx';
import { profile, typingWords } from '../data.js';
import { asset } from '../utils.js';

export default function Hero() {
  const { t, tr } = useLang();

  return (
    <section id="home" className="scroll-mt-20 mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-32 md:grid-cols-[1.2fr_1fr]">
      <div>
        <Reveal>
          <Logo className="mb-8 h-12 w-auto" />
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl">{profile.name}</h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-4 text-xl sm:text-2xl">{tr(profile.headline)}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-2 font-display text-lg">
            <TypingText words={typingWords} />
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-3 font-display text-muted">{profile.tagline}</p>
        </Reveal>
        <Reveal delay={0.35}>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">{tr(profile.intro)}</p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">{t('explore_work')}</a>
            <a href="#contact" className="btn-ghost">{t('contact_me')}</a>
            <a href={asset('cv-asuy.pdf')} download className="btn-ghost">
              <Download size={18} />
              {t('download_cv')}
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.45}>
          <p className="mt-8 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <span>{tr(profile.location)}</span>
            <span>{tr(profile.status)}</span>
          </p>
        </Reveal>
      </div>
      <Reveal delay={0.2} className="justify-self-center">
        <ProfilePhoto />
      </Reveal>
    </section>
  );
}

'use client';

import { useEffect } from 'react';
import { DICT, type Dict, type Locale } from './i18n';
import { BeatsStage } from './beats/BeatsStage';

/* Ported from the current wazcher.com /citora page: the Shift section ("Discovery moved into the
 * answer.") and the pinned "See it. Find it. Hit it." stage. Styles live in citora-port.css, all
 * scoped under .cz so they never touch the rest of this page. */

function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.cz .rv'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('rv-wait');
        io.observe(el);
      }
    }
    return () => io.disconnect();
  }, []);
}

function dict(lang: string): { t: Dict; id: Locale } {
  const id: Locale = lang === 'zh' ? 'zh-TW' : lang === 'zh-CN' ? 'zh-CN' : 'en';
  return { t: DICT[id], id };
}

export function ShiftSection({ lang }: { lang: string }) {
  const { t: all, id } = dict(lang);
  const t = all.shift;
  useReveal();
  return (
    <div className="cz" data-lang={id}>
      <section className="sec tone tone-paper tone-white" aria-labelledby="shift-title">
        <div className="wrap sec-in">
          <header className="sec-head rv">
            <p className="eyebrow">{t.label}</p>
            <h2 id="shift-title" className="h2">{t.title}</h2>
            <p className="body">{t.sub}</p>
          </header>
          <dl className="stat-row rv">
            {t.stats.map((st) => (
              <div key={st.n} className="stat">
                <dt className="stat-d">{st.d}</dt>
                <dd className="stat-v">
                  {st.n}
                  <span className="u">{st.u}</span>
                </dd>
                <dd className="stat-src">{st.s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}

export function CitoraBeats({ lang }: { lang: string }) {
  const { t, id } = dict(lang);
  return (
    <div className="cz" data-lang={id} id="features">
      <section className="sec tone tone-ink2 sec-beats sec-beats-b" aria-labelledby="citora-title">
        <div className="wrap sec-in">
          <h2 id="citora-title" className="sr-only">{t.citora.title}</h2>
          <BeatsStage t={t.citora} note={t.demoNote} />
        </div>
      </section>
    </div>
  );
}

import { useRef } from 'react'
import { countries } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'

/** Países onde a RW7 já trabalhou, com bandeiras. */
export function World() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.world__head > *', {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.world__head', start: 'top 85%' },
      })
      gsap.from('.country', {
        opacity: 0,
        y: 40,
        stagger: 0.07,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.world__list', start: 'top 88%' },
      })
    },
    { scope: ref },
  )

  return (
    <section className="world section" ref={ref} aria-labelledby="world-title">
      <div className="world__head">
        <h2 id="world-title" className="display display--md">
          O Brasil é a base. <em>O mundo também é set.</em>
        </h2>
        <p>Países onde já levamos câmera, equipe e boas ideias.</p>
      </div>

      <ul className="world__list">
        {countries.map((c) => (
          <li className="country" key={c.flag}>
            <img src={`/media/bandeiras/${c.flag}.svg`} alt="" width={40} height={30} loading="lazy" />
            <span>{c.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

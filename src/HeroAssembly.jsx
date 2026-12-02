import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Check, Code2, Mail, MessageCircle, MousePointer2, Sparkles, Workflow } from 'lucide-react';

const agents = [
  ['#3359e7', 'Ideia'], ['#202126', 'Fluxo'], ['#d87458', 'Texto'],
  ['#8171bf', 'Código'], ['#507a88', 'Revisão'],
];

export default function HeroAssembly() {
  const stage = useRef(null);
  const timeline = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const hero = stage.current?.closest('.hero');
    if (!hero) return;
    const select = gsap.utils.selector(hero);
    let tl;
    const build = () => {
      tl?.kill();
      const heroRect = hero.getBoundingClientRect();
      const place = (element, dx = 0, dy = 0) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.left - heroRect.left + rect.width * .52 + dx, y: rect.top - heroRect.top + rect.height * .46 + dy };
      };
      const words = select('.hero-word');
      const cards = select('.build-card');
      const cursors = select('.agent-cursor');
      const targets = [words[0], words[1], words[2], cards[0], cards[1], cards[2], cards[3]];
      const compact = window.innerWidth < 700;
      gsap.set([...words, ...cards, ...select('.hero-copy'), ...select('.hero-actions'), ...select('.hero-footnote')], { clearProps: 'all' });
      tl = gsap.timeline({ onComplete: () => setPlaying(false) });
      tl.set(words, { autoAlpha: .38 });
      tl.set(cards, { autoAlpha: 0 });
      tl.set(select('.hero-copy, .hero-actions, .hero-footnote'), { autoAlpha: .95, y: 5 });
      tl.set(cursors, { autoAlpha: 0 });
      const starts = [
        { x: heroRect.width * .14, y: heroRect.height * .1 }, { x: heroRect.width + 15, y: 20 },
        { x: heroRect.width * .8, y: heroRect.height + 10 }, { x: -30, y: heroRect.height * .76 },
        { x: heroRect.width + 15, y: heroRect.height * .8 },
      ];
      cursors.forEach((cursor, i) => tl.set(cursor, starts[i], 0));
      tl.set(cursors[0], { autoAlpha: 1 }, 0);
      targets.forEach((target, index) => {
        const cursor = cursors[index % cursors.length];
        const p = place(target, index % 2 ? 8 : -8, 10);
        const at = .12 + index * .39;
        tl.to(cursor, { autoAlpha: 1, duration: .12 }, at);
        tl.to(cursor, { x: p.x, y: p.y, duration: .44, ease: 'power2.inOut' }, at);
        tl.fromTo(target, { x: index < 3 ? (compact ? 0 : (index % 2 ? 20 : -20)) : (index % 2 ? 52 : -52), y: index < 3 ? 10 : 18, rotation: index < 3 ? 0 : (index % 2 ? 3 : -3), autoAlpha: index < 3 ? .38 : 0, scale: .94 },
          { x: 0, y: 0, rotation: 0, autoAlpha: 1, scale: 1, duration: .52, ease: 'back.out(1.4)' }, at + .28);
        tl.to(cursor, { scale: .78, duration: .08, yoyo: true, repeat: 1 }, at + .47);
        if (index === 2) tl.to(target, { color: '#3359e7', duration: .22 }, at + .68);
      });
      tl.to(select('.hero-copy, .hero-actions, .hero-footnote'), { autoAlpha: 1, y: 0, duration: .5, stagger: .12, ease: 'power2.out' }, 2.05);
      tl.to(cursors, { autoAlpha: 0, duration: .3, stagger: .04 }, 3.15);
      timeline.current = tl;
      setPlaying(true);
    };
    const frame = requestAnimationFrame(build);
    let resizeTimer;
    let previousWidth = hero.clientWidth;
    const resize = () => {
      if (hero.clientWidth === previousWidth) return;
      previousWidth = hero.clientWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 250);
    };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); clearTimeout(resizeTimer); window.removeEventListener('resize', resize); tl?.kill(); gsap.set(select('.hero-word, .build-card, .hero-copy, .hero-actions, .hero-footnote, .agent-cursor'), { clearProps: 'all' }); };
  }, [run]);

  return <>
    <div className="hero-stage" ref={stage} aria-label="Demonstração visual de cursores montando ideias para um projeto">
      <div className="stage-grid" aria-hidden="true" />
      <div className="stage-main build-card">
        <div className="stage-window-top"><span className="window-mark"><span/><span/></span><strong>Rascunho de um projeto</strong><span className="window-state"><span/> em construção</span></div>
        <div className="stage-window-body">
          <div className="stage-flow-row"><span className="flow-symbol lilac"><MessageCircle size={17}/></span><div><strong>Você me conta o problema</strong><small>Uma ideia, uma tarefa ou uma rotina travada</small></div><span className="flow-status">01</span></div>
          <div className="stage-flow-line"/>
          <div className="stage-flow-row"><span className="flow-symbol lime"><Workflow size={17}/></span><div><strong>Eu desenho o caminho</strong><small>Fluxo, prioridades e ferramentas</small></div><span className="flow-status">02</span></div>
          <div className="stage-flow-line"/>
          <div className="stage-flow-row"><span className="flow-symbol teal"><Code2 size={17}/></span><div><strong>Eu construo com você</strong><small>Algo útil para o trabalho de verdade</small></div><span className="flow-status">03</span></div>
        </div>
      </div>
      <div className="stage-note note-one build-card"><span className="note-icon lime"><Sparkles size={17}/></span><span><strong>Agente de IA</strong><small>Menos tarefa repetida</small></span></div>
      <div className="stage-note note-two build-card"><span className="note-icon lilac"><Mail size={17}/></span><span><strong>Integrações</strong><small>Ferramentas conversando</small></span></div>
      <div className="stage-note note-three build-card"><span className="note-icon teal"><Check size={17}/></span><span><strong>Feito com você</strong><small>Do início ao ajuste</small></span></div>
      <button className="replay" type="button" onClick={() => { timeline.current?.kill(); setRun(v => v + 1); }} aria-label="Reproduzir montagem da hero">{playing ? 'Montando a hero' : 'Rever montagem'} <ArrowRight size={14}/></button>
    </div>
    <div className="cursor-layer" aria-hidden="true">{agents.map(([color, label], i) => <div key={label} className="agent-cursor" style={{ '--cursor': color }}><MousePointer2 size={23} fill="white" strokeWidth={2}/><span>{label}</span></div>)}</div>
  </>;
}

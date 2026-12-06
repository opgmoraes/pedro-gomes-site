import React, {useEffect, useRef} from 'react';
import {ArrowUpRight, Mail, MousePointer2, Workflow, Code2} from 'lucide-react';
import {profile, whatsappUrl} from './config';
import './bio.css';

const projects = [
  {name: 'Orqia', id: 'orca', url: profile.orcaUrl},
  {name: 'For Builders', id: 'builders', url: profile.forBuildersUrl}
];

function Cover({project}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        ref.current.classList.add('entered');
        observer.disconnect();
      }
    }, {threshold: 0.15});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const Tag = project.url ? 'a' : 'article';
  return <Tag className={'pg-cover '+project.id} ref={ref} href={project.url || undefined} target={project.url ? '_blank' : undefined} rel={project.url ? 'noreferrer' : undefined} aria-label={project.id === 'builders' ? 'Conhecer a newsletter For Builders' : undefined}>
    {project.id === 'builders' ? <><img className="pg-cover-image" src="./bio-media/for-builders-banner.webp" alt="" loading="lazy"/><div className="pg-builders-copy"><span>NEWSLETTER · IA · STARTUPS · NEGÓCIOS</span><h3>O futuro não se espera.<br/><em>Se constrói.</em></h3><p>Ideias e tendências para quem está criando o que vem a seguir.</p><strong>Conhecer a For Builders <ArrowUpRight size={18}/></strong></div></> : <>
    <svg aria-hidden="true" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="currentColor" strokeWidth="3">
        {Array.from({length: 29}, (_,i)=><path key={i} d={`M ${120+i*8} 430 C 430 350, 550 ${285-i*7}, 595 ${180-i*5} S 620 ${275-i*5}, 890 ${95-i*4}`}/>)}
      </g>
    </svg><div className="pg-cover-content"><span>Produto digital</span><h3>{project.name}</h3><p>{project.url ? 'Conhecer projeto' : 'Uma prévia do que estou construindo'}</p></div>{project.url && <ArrowUpRight className="cover-arrow" aria-hidden="true"/>}</>}
  </Tag>;
}

export default function Bio() {
  const contactUrl = whatsappUrl('Olá, Pedro! Vi sua bio e quero conversar sobre um projeto.');
  return <main className="pg-bio">
    <section className="pg-portrait">
      <img src={profile.photo || './bio-media/workspace.jpg'} alt="" />
      <div className="pg-portrait-copy"><span className="pg-eyebrow">DESENVOLVEDOR INDEPENDENTE</span><h1>Pedro<br/>Gomes<span>.</span></h1><p>Crio agentes de IA, automações e sistemas sob medida.</p></div>
    </section>
    <div className="pg-shelf"><section><h2 className="pg-section-heading">Meu trabalho</h2>
      <a className="pg-site-banner" href="./index.html" aria-label="Conheça meu trabalho no site de Pedro Gomes">
        <div className="pg-site-stage" aria-hidden="true"><div className="pg-site-window"><div className="pg-site-window-bar"><span/><span/><span/><b>pedrogm.dev</b></div><div className="pg-site-window-body"><div><Code2 size={17}/><i/></div><div><Workflow size={17}/><i/></div><div><Mail size={17}/><i/></div></div></div><span className="pg-site-cursor cursor-a"><MousePointer2 size={22}/></span><span className="pg-site-cursor cursor-b"><MousePointer2 size={19}/></span><span className="pg-site-cursor cursor-c"><MousePointer2 size={18}/></span></div>
        <div className="pg-site-copy"><span>PEDRO GOMES / DESENVOLVEDOR</span><h3>Agentes de IA.<br/>Sistemas sob medida.</h3><p>Conheça como penso, desenho e construo cada projeto.</p><strong>Conheça meu trabalho <ArrowUpRight size={20}/></strong></div>
      </a>
    </section><section><h2 className="pg-section-heading">O que estou construindo</h2>
      {projects.map(p=><Cover key={p.id} project={p}/>)}
    </section><section className="pg-links"><h2 className="pg-section-heading">Fale comigo</h2><div className="pg-link-grid">
      <a className="pg-link-card whatsapp" href={contactUrl} target="_blank" rel="noreferrer" aria-label="Conversar com Pedro no WhatsApp"><span className="pg-link-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 11.7a8 8 0 0 1-11.7 7.1L4 20l1.3-4.2A8 8 0 1 1 20 11.7Z"/><path d="M8.5 8.5c.2-.5.5-.6.8-.6h.5c.3 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c.7 1.3 1.6 2.2 3 2.8l.7-.6c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.3.6-.1.7-.6 1.2-1.4 1.3-1.9.2-5.9-2.7-7.1-5.5-.4-.9-.4-1.8.2-2.6Z"/></svg></span><ArrowUpRight className="pg-link-arrow" size={19}/><strong>WhatsApp</strong><small>Vamos conversar sobre sua ideia</small></a>
      <a className="pg-link-card email" href={'mailto:'+profile.email} aria-label={'Enviar e-mail para '+profile.email}><span className="pg-link-icon"><Mail size={24} strokeWidth={1.8}/></span><ArrowUpRight className="pg-link-arrow" size={19}/><strong>E-mail</strong><small>{profile.email}</small></a>
    </div>
    </section></div>
  </main>;
}

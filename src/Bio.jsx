import React, {useEffect, useRef} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {profile, whatsappUrl} from './config';
import './bio.css';

const projects = [
  {name: 'For Builders', id: 'builders', url: profile.forBuildersUrl},
  {name: 'Orca', id: 'orca', url: profile.orcaUrl}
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
  const contactUrl = whatsappUrl('Olá, Pedro! Vi sua bio, gostaria de ver seus projetos e conversar sobre uma ideia.');
  const links = [['WhatsApp',whatsappUrl()],['E-mail',profile.email && 'mailto:'+profile.email],['GitHub',profile.github],['LinkedIn',profile.linkedin],['Instagram',profile.instagram]].filter(([,url])=>url);
  return <main className="pg-bio">
    <section className="pg-portrait">
      <img src={profile.photo || './bio-media/workspace.jpg'} alt="" />
      <div className="pg-portrait-copy"><span className="pg-eyebrow">DESENVOLVEDOR INDEPENDENTE</span><h1>Pedro<br/>Gomes<span>.</span></h1><p>Crio agentes de IA, automações e sistemas sob medida.</p></div>
    </section>
    <div className="pg-shelf"><section><h2 className="pg-section-heading">O que estou construindo</h2>
      {projects.map(p=><Cover key={p.id} project={p}/>)}
    </section><section className="pg-contact" aria-label="Conversar sobre um projeto">
      <div className="pg-contact-art" aria-hidden="true"><span className="pg-contact-orbit orbit-one"/><span className="pg-contact-orbit orbit-two"/><span className="pg-contact-orbit orbit-three"/><span className="pg-contact-core">PG</span></div>
      <div className="pg-contact-copy"><p>Quer conhecer meu trabalho?</p><h2>Vamos conversar<br/>sobre sua ideia.</h2>
      {contactUrl ? <a className="pg-contact-button" href={contactUrl} target="_blank" rel="noreferrer">Ver projetos no WhatsApp <ArrowUpRight size={20}/></a> : <span className="pg-contact-pending">Contato direto em breve</span>}</div>
    </section><section className="pg-links"><h2 className="pg-section-heading">Encontre-me por aqui</h2>
      <a href="./index.html">Conheça meu trabalho <ArrowUpRight/></a>
      {links.map(([label,url])=><a key={label} href={url}>{label}<ArrowUpRight/></a>)}
    </section></div>
  </main>;
}

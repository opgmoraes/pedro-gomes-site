import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Bot,
  BriefcaseBusiness, Check, ChevronDown, Code2, Copy, Database, ExternalLink,
  Github, Globe2, LayoutDashboard, Mail, Menu, MessageCircle, MousePointer2,
  PanelTop, Send, Sparkles, Star, Workflow, X,
} from 'lucide-react';
import { siReact, siJavascript, siNodedotjs, siTailwindcss, siFirebase, siSupabase } from 'simple-icons';
import { profile, whatsappUrl } from './config';
import './styles.css';

const tools = [
  ['React', siReact], ['JavaScript', siJavascript], ['Node.js', siNodedotjs],
  ['Tailwind CSS', siTailwindcss], ['Firebase', siFirebase], ['Supabase', siSupabase],
];

function Brand({ small = false }) {
  return <a className={`brand ${small ? 'brand-small' : ''}`} href="./index.html" aria-label="Pedro Gomes, voltar ao início">
    <img src="./brand-mark.svg" alt="" width="34" height="34" />
    <span>Pedro Gomes<span className="brand-period">.</span></span>
  </a>;
}

function Header({ bio = false }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <header className="site-header">
    <div className="header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Navegação principal">
        <a href="./index.html#solucoes">Soluções</a>
        <a href="./index.html#fluxos">Fluxos</a>
        <a href="./index.html#processo">Processo</a>
        <a href="./bio.html" aria-current={bio ? 'page' : undefined}>Links</a>
      </nav>
      <a className="header-cta" href="./index.html#contato">Vamos conversar <ArrowUpRight size={15} /></a>
      <button className="mobile-menu-button" type="button" aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
    </div>
    {open && <nav className="mobile-nav" aria-label="Navegação móvel" onClick={() => setOpen(false)}>
      <a href="./index.html#solucoes">Soluções</a><a href="./index.html#fluxos">Fluxos</a><a href="./index.html#processo">Processo</a><a href="./bio.html">Links</a><a href="./index.html#contato">Contato</a>
    </nav>}
  </header>;
}

function Cursor({ color, label, className = '' }) {
  return <div className={`agent-cursor ${className}`} style={{ '--cursor': color }} aria-hidden="true">
    <MousePointer2 size={22} fill="white" strokeWidth={1.8} /><span>{label}</span>
  </div>;
}

function HeroMotion() {
  const stage = useRef(null);
  const timeline = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (!stage.current || reduceMotion) return;
    const q = gsap.utils.selector(document.querySelector('.hero'));
    const tl = gsap.timeline({ paused: true, onComplete: () => setPlaying(false) });
    tl.set(q('.build-piece'), { opacity: 0 });
    tl.set(q('.agent-cursor'), { opacity: 0 });
    tl.fromTo(q('.hero-word'), { opacity: 0, y: 60, rotate: 4, filter: 'blur(8px)' }, { opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)', duration: .8, stagger: .11, ease: 'power3.out' }, .15);
    tl.fromTo(q('.build-card'), { opacity: 0, y: 95, rotate: -9, scale: .84 }, { opacity: 1, y: 0, rotate: 0, scale: 1, duration: .95, stagger: .18, ease: 'power3.out' }, 1.25);
    tl.fromTo(q('.hero-copy'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, 1.65);
    tl.fromTo(q('.hero-actions'), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .55, ease: 'power2.out' }, 1.85);
    const paths = [
      { from: { x: -40, y: 260 }, via: { x: 175, y: 122 }, to: { x: 310, y: 92 }, start: .05 },
      { from: { x: 700, y: -25 }, via: { x: 515, y: 170 }, to: { x: 460, y: 248 }, start: .6 },
      { from: { x: 670, y: 350 }, via: { x: 470, y: 270 }, to: { x: 390, y: 155 }, start: 1.1 },
      { from: { x: -20, y: 450 }, via: { x: 210, y: 330 }, to: { x: 290, y: 330 }, start: 1.55 },
      { from: { x: 660, y: 410 }, via: { x: 490, y: 350 }, to: { x: 420, y: 340 }, start: 1.9 },
    ];
    const widthScale = stage.current.clientWidth / 700;
    const heightScale = stage.current.clientHeight / 520;
    q('.agent-cursor').forEach((el, index) => {
      const p = paths[index];
      tl.set(el, { x: p.from.x * widthScale, y: p.from.y * heightScale }, 0);
      tl.to(el, { opacity: 1, duration: .08 }, p.start);
      tl.to(el, { x: p.via.x * widthScale, y: p.via.y * heightScale, duration: .65, ease: 'power2.inOut' }, p.start);
      tl.to(el, { x: p.to.x * widthScale, y: p.to.y * heightScale, duration: .45, ease: 'power2.out' }, p.start + .65);
      tl.to(el, { opacity: 0, duration: .25 }, p.start + 1.12);
    });
    tl.play();
    timeline.current = tl;
    return () => tl.kill();
  }, [reduceMotion]);
  const replay = () => { setPlaying(true); if (reduceMotion) setReduceMotion(false); else timeline.current?.restart(); };
  return <div className="hero-stage" ref={stage} aria-label="Ilustração de agentes organizando um fluxo de trabalho">
    <div className="stage-grid" aria-hidden="true" />
    <div className="stage-main build-card build-piece">
      <div className="stage-window-top"><span className="window-mark"><span /> <span /></span><strong>Fluxo de atendimento</strong><span className="window-state"><span /> Operando</span></div>
      <div className="stage-window-body">
        <div className="stage-flow-row"><span className="flow-symbol lilac"><MessageCircle size={16} /></span><div><strong>Nova conversa</strong><small>Mensagem recebida pelo WhatsApp</small></div><span className="flow-status">Entrada</span></div>
        <div className="stage-flow-line" />
        <div className="stage-flow-row"><span className="flow-symbol lime"><Bot size={16} /></span><div><strong>Agente qualifica</strong><small>Entende o pedido e reúne contexto</small></div><span className="flow-status">IA</span></div>
        <div className="stage-flow-line" />
        <div className="stage-flow-row"><span className="flow-symbol teal"><LayoutDashboard size={16} /></span><div><strong>CRM atualizado</strong><small>Próximo passo visível para a equipe</small></div><span className="flow-status">Sistema</span></div>
      </div>
    </div>
    <div className="stage-note note-one build-card build-piece"><span className="note-icon lime"><Sparkles size={17}/></span><span><strong>Agente SDR</strong><small>Lead organizado</small></span></div>
    <div className="stage-note note-two build-card build-piece"><span className="note-icon lilac"><Mail size={17}/></span><span><strong>E-mail respondido</strong><small>Rascunho para revisão</small></span></div>
    <div className="stage-note note-three build-card build-piece"><span className="note-icon teal"><Check size={17}/></span><span><strong>Próxima ação</strong><small>Equipe no controle</small></span></div>
    <Cursor color="#9b78e6" label="Ideia" className="cursor-one" /><Cursor color="#0b746d" label="Sistema" className="cursor-two" /><Cursor color="#db7ea5" label="Contexto" className="cursor-three" /><Cursor color="#a2c645" label="Agente" className="cursor-four" /><Cursor color="#318eaa" label="Revisão" className="cursor-five" />
    <button className="replay" type="button" onClick={replay} aria-label="Reproduzir animação da hero">{reduceMotion ? 'Ver animação' : playing ? 'Montando a cena' : 'Rever animação'} <ArrowRight size={14}/></button>
  </div>;
}

function SectionLabel({ children }) { return <span className="section-label"><span />{children}</span>; }

function FlowDiagram({ type }) {
  const flows = {
    whatsapp: [
      { icon: <MessageCircle size={20}/>, title: 'Mensagem', detail: 'Cliente entra em contato', color: 'purple' },
      { icon: <Bot size={20}/>, title: 'Agente', detail: 'Entende e organiza', color: 'lime' },
      { icon: <Database size={20}/>, title: 'CRM', detail: 'Registra o contexto', color: 'teal' },
      { icon: <Check size={20}/>, title: 'Equipe', detail: 'Assume quando precisa', color: 'pink' },
    ],
    sdr: [
      { icon: <Globe2 size={20}/>, title: 'Novo lead', detail: 'Interesse identificado', color: 'purple' },
      { icon: <Bot size={20}/>, title: 'Agente SDR', detail: 'Qualifica o contato', color: 'lime' },
      { icon: <LayoutDashboard size={20}/>, title: 'CRM', detail: 'Organiza o funil', color: 'teal' },
      { icon: <BriefcaseBusiness size={20}/>, title: 'Comercial', detail: 'Recebe o próximo passo', color: 'pink' },
    ],
    reviews: [
      { icon: <Star size={20}/>, title: 'Avaliação', detail: 'Novo comentário', color: 'purple' },
      { icon: <Bot size={20}/>, title: 'Agente', detail: 'Lê e classifica', color: 'lime' },
      { icon: <Mail size={20}/>, title: 'Resposta', detail: 'Rascunho preparado', color: 'teal' },
      { icon: <Check size={20}/>, title: 'Revisão', detail: 'Pessoa aprova', color: 'pink' },
    ],
  };
  return <div className="flow-diagram" key={type}>
    <div className="diagram-backdrop" />
    <div className="diagram-path" aria-hidden="true" />
    {flows[type].map((node, index) => <React.Fragment key={node.title}>
      <div className={`diagram-node ${node.color}`}><div className="diagram-icon">{node.icon}</div><div><strong>{node.title}</strong><small>{node.detail}</small></div></div>
      {index < 3 && <div className="diagram-connector" aria-hidden="true"><span /><ArrowRight size={16}/></div>}
    </React.Fragment>)}
  </div>;
}

function BrandIcon({ icon, name }) {
  return <div className="brand-tool"><svg viewBox="0 0 24 24" width="22" height="22" role="img" aria-label={name}><path fill={`#${icon.hex}`} d={icon.path}/></svg><span>{name}</span></div>;
}

function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState('');
  const [message, setMessage] = useState('');
  const whats = whatsappUrl();
  const copy = async () => {
    const text = `Olá, Pedro! Quero conversar sobre um projeto.\n\n${message.trim() || 'Tenho uma ideia de agente de IA ou sistema sob medida.'}`;
    try { await navigator.clipboard.writeText(text); setCopied(true); setFallback(''); }
    catch { setCopied(false); setFallback(text); }
  };
  return <section id="contato" className="contact-section section-shell">
    <div className="contact-layout">
      <div><SectionLabel>Vamos conversar</SectionLabel><h2>Tem um processo que pode funcionar melhor?</h2><p>Me conte o que você precisa. Pode ser um agente, um CRM, um site ou só um problema que ainda não tem nome de solução.</p><div className="contact-availability"><span /> Atendimento direto com quem desenvolve</div></div>
      <div className="contact-card"><label htmlFor="project-message">Conte em poucas linhas</label><textarea id="project-message" value={message} onChange={event => setMessage(event.target.value)} placeholder="Hoje minha equipe faz... Gostaria de melhorar..." rows="5"/><div className="contact-actions">{whats && <a className="button button-dark" href={whats} target="_blank" rel="noreferrer">Chamar no WhatsApp <ArrowUpRight size={17}/></a>}{profile.email && <a className="button button-outline" href={`mailto:${profile.email}`}>Enviar e-mail <Mail size={17}/></a>}<button className="button button-outline" type="button" onClick={copy}>{copied ? 'Mensagem copiada' : 'Copiar mensagem'} {copied ? <Check size={17}/> : <Copy size={17}/>}</button></div>{fallback && <div className="copy-fallback"><label htmlFor="copy-fallback-text">Selecione e copie a mensagem</label><textarea id="copy-fallback-text" readOnly value={fallback} rows="4" onFocus={event => event.target.select()}/></div>}<small>{profile.whatsapp || profile.email ? 'Escolha como prefere falar comigo.' : 'Contatos diretos serão adicionados quando Pedro enviar os endereços. Por enquanto, copie o texto do seu projeto.'}</small></div>
    </div>
  </section>;
}

function Home() {
  const [flow, setFlow] = useState('whatsapp');
  return <><Header /><main>
    <section className="hero section-shell" id="inicio"><div className="hero-content"><div className="hero-kicker"><span className="status-dot" /> Desenvolvimento sob medida, do primeiro fluxo à operação</div><h1><span className="hero-word">Agentes de IA</span><span className="hero-word">e sistemas que</span><span className="hero-word hero-accent">trabalham com você.</span></h1><p className="hero-copy">Crio agentes para WhatsApp, e-mail e vendas — e desenvolvo CRMs, dashboards e sites para profissionais e pequenas empresas.</p><div className="hero-actions"><a className="button button-dark" href="#contato">Conversar sobre um projeto <ArrowUpRight size={18}/></a><a className="button button-text" href="#solucoes">Explorar soluções <ArrowDownRight size={18}/></a></div><div className="hero-footnote"><span className="tiny-icon"><Code2 size={15}/></span> Você fala direto com quem desenha e desenvolve.</div></div><HeroMotion /></section>
    <section id="solucoes" className="solutions-section section-shell"><div className="section-heading"><div><SectionLabel>O que eu desenvolvo</SectionLabel><h2>Uma solução para o seu processo. <em>Não o contrário.</em></h2></div><p>Posso construir um agente, um sistema ou conectar os dois. A escolha depende do trabalho que você quer melhorar.</p></div><div className="solutions-grid"><article className="solution-card agent-solution"><div className="solution-copy"><div className="solution-icon"><Bot size={23}/></div><h3>Agentes de IA</h3><p>Para conversar, organizar informações e preparar o próximo passo sem deixar sua equipe no escuro.</p><div className="chip-row"><span>WhatsApp</span><span>E-mail</span><span>SDR</span><span>Avaliações</span><span>CRM</span></div><a href="#fluxos">Ver fluxos possíveis <ArrowUpRight size={16}/></a></div><div className="solution-illustration agent-illustration"><div className="chat-bubble incoming"><MessageCircle size={15}/> Cliente pediu informações</div><div className="chat-bubble processing"><Sparkles size={15}/> Agente reuniu o contexto</div><div className="chat-bubble done"><Check size={15}/> Equipe recebeu o próximo passo</div></div></article><article className="solution-card system-solution"><div className="solution-copy"><div className="solution-icon"><PanelTop size={23}/></div><h3>Sistemas sob medida</h3><p>Ferramentas para reunir dados, dar visibilidade à operação e organizar o trabalho do seu jeito.</p><div className="chip-row"><span>CRMs</span><span>Dashboards</span><span>Sites</span><span>Integrações</span></div><a href="#processo">Entender como trabalho <ArrowUpRight size={16}/></a></div><div className="solution-illustration system-illustration"><div className="mock-app"><div className="mock-app-nav"><span className="mock-logo"/> <span>Visão geral</span><span>Contatos</span><span>Atividades</span></div><div className="mock-app-body"><div><small>PAINEL</small><strong>Seu trabalho, em um lugar.</strong></div><div className="mock-mini-grid"><span/><span/><span/></div><div className="mock-chart"><i/><i/><i/><i/><i/><i/><i/></div></div></div></div></article></div></section>
    <section id="fluxos" className="flows-section"><div className="section-shell"><div className="section-heading"><div><SectionLabel>Demonstrações conceituais</SectionLabel><h2>Veja como um agente pode entrar no trabalho.</h2></div><p>Exemplos fictícios para mostrar possibilidades. Cada implementação real é desenhada para as ferramentas, regras e pessoas do seu negócio.</p></div><div className="flow-tabs" role="tablist" aria-label="Exemplos de fluxos"><button role="tab" aria-selected={flow === 'whatsapp'} onClick={() => setFlow('whatsapp')}><MessageCircle size={17}/> Atendimento</button><button role="tab" aria-selected={flow === 'sdr'} onClick={() => setFlow('sdr')}><BriefcaseBusiness size={17}/> SDR</button><button role="tab" aria-selected={flow === 'reviews'} onClick={() => setFlow('reviews')}><Star size={17}/> Avaliações</button></div><FlowDiagram type={flow}/><div className="flow-caption"><span><span className="caption-dot"/> Fluxo ilustrativo — não representa cliente ou produto implantado</span><a href="#contato">Pensar em um fluxo para mim <ArrowUpRight size={16}/></a></div></div></section>
    <section id="processo" className="process-section section-shell"><div className="section-heading"><div><SectionLabel>Como trabalhamos</SectionLabel><h2>Do problema ao primeiro fluxo funcionando.</h2></div><p>Você não precisa chegar com a solução pronta. Começamos entendendo o processo e decidimos juntos o que vale construir.</p></div><div className="process-grid"><div><span>01</span><div className="process-icon"><AudioLines size={23}/></div><h3>Entender</h3><p>Conversamos sobre a tarefa, quem participa e o que hoje consome tempo ou causa atrito.</p></div><div><span>02</span><div className="process-icon"><Workflow size={23}/></div><h3>Desenhar</h3><p>Defino o fluxo, as integrações e o papel exato do sistema ou do agente.</p></div><div><span>03</span><div className="process-icon"><Code2 size={23}/></div><h3>Construir e ajustar</h3><p>Desenvolvo uma versão utilizável, acompanho o uso e refino o que precisa melhorar.</p></div></div></section>
    <section className="about-strip section-shell"><div className="about-avatar"><img src="./brand-mark.svg" alt="" /></div><div><SectionLabel>Prazer, sou Pedro Gomes</SectionLabel><h2>Desenvolvedor. Um parceiro direto para tirar a ideia do papel.</h2><p>Trabalho sozinho e participo de cada etapa: da conversa inicial ao desenvolvimento. Combino código, ferramentas existentes e IA quando isso resolve o problema de verdade.</p></div><a className="round-link" href="./bio.html" aria-label="Conhecer Pedro Gomes"><ArrowUpRight size={23}/></a></section>
    <section className="tools-section section-shell"><div className="tools-heading"><SectionLabel>Ferramentas que uso</SectionLabel><p>A tecnologia muda conforme o projeto. Estas fazem parte do meu trabalho.</p></div><div className="tools-list">{tools.map(([name, icon]) => <BrandIcon name={name} icon={icon} key={name}/>)}</div></section>
    <section className="faq-section section-shell"><div className="section-heading"><div><SectionLabel>Perguntas frequentes</SectionLabel><h2>Antes de começar.</h2></div></div><div className="faq-list"><details><summary>Preciso saber exatamente qual agente ou sistema quero? <ChevronDown size={19}/></summary><p>Não. Conte como o trabalho acontece e o que você quer melhorar. A solução é definida a partir desse contexto.</p></details><details><summary>Você integra com as ferramentas que já uso? <ChevronDown size={19}/></summary><p>Quando a ferramenta permite integração, posso planejar como conectar os dados e etapas. Isso é avaliado no início de cada projeto.</p></details><details><summary>O agente substitui decisões da minha equipe? <ChevronDown size={19}/></summary><p>O papel do agente é definido para cada fluxo. Tarefas que exigem revisão ou aprovação podem permanecer com uma pessoa.</p></details><details><summary>Você também desenvolve o CRM ou site? <ChevronDown size={19}/></summary><p>Sim. Desenvolvo CRMs, dashboards, sites e outros sistemas sob medida, de forma independente ou junto dos agentes.</p></details></div></section>
    <ContactSection />
  </main><Footer /></>;
}

function Footer() { return <footer className="site-footer"><div className="section-shell footer-inner"><Brand small/><p>Agentes de IA e sistemas sob medida.</p><div><a href="./index.html#solucoes">Soluções</a><a href="./index.html#fluxos">Fluxos</a><a href="./bio.html">Links</a><a href="./index.html#contato">Contato</a></div><small>© {new Date().getFullYear()} Pedro Gomes</small></div></footer>; }

function BioLink({ href, icon, eyebrow, title, description, className = '', external = false }) {
  const content = <><div className="bio-link-top">{icon}<ArrowUpRight size={18}/></div><div><small>{eyebrow}</small><strong>{title}</strong><p>{description}</p></div></>;
  return href ? <a className={`bio-link ${className}`} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{content}</a> : <div className={`bio-link bio-unavailable ${className}`}>{content}</div>;
}

function Bio() {
  return <><Header bio /><main className="bio-page section-shell"><div className="bio-top"><div className="bio-portrait">{profile.photo ? <img src={profile.photo} alt="Pedro Gomes"/> : <img src="./brand-mark.svg" alt=""/>}</div><div><span className="bio-hello">Olá, eu sou</span><h1>Pedro Gomes<span>.</span></h1><p>Desenvolvedor de agentes de IA e sistemas sob medida para negócios que querem trabalhar melhor.</p></div></div><div className="bio-bento"><BioLink className="bio-feature" href="./index.html" icon={<Globe2 size={21}/>} eyebrow="SITE PROFISSIONAL" title="Conheça meu trabalho" description="Agentes de IA, CRMs, dashboards e sites criados para processos reais."/><BioLink href={profile.whatsapp ? whatsappUrl() : './index.html#contato'} icon={<MessageCircle size={21}/>} eyebrow="CONVERSAR" title="Vamos falar do seu projeto" description={profile.whatsapp ? 'Me chame pelo WhatsApp.' : 'Conte sua ideia na página de contato.'} external={Boolean(profile.whatsapp)}/><BioLink href={profile.github || null} icon={<Github size={21}/>} eyebrow="CÓDIGO" title="GitHub" description={profile.github ? 'Projetos e código.' : 'Link será adicionado em breve.'} external={Boolean(profile.github)}/><BioLink href={profile.email ? `mailto:${profile.email}` : null} icon={<Mail size={21}/>} eyebrow="CONTATO" title="E-mail" description={profile.email || 'Endereço será adicionado em breve.'}/><BioLink className="bio-work" href="./index.html#fluxos" icon={<Workflow size={21}/>} eyebrow="EXEMPLOS" title="Veja fluxos de agentes" description="Três demonstrações conceituais de atendimento, SDR e avaliações."/>{(profile.linkedin || profile.instagram) && <div className="bio-socials">{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14}/></a>}{profile.instagram && <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram <ExternalLink size={14}/></a>}</div>}</div><div className="bio-bottom"><span>Produtos e newsletter serão adicionados quando estiverem publicados.</span><a href="./index.html">Voltar ao site <ArrowRight size={15}/></a></div></main></>;
}

createRoot(document.getElementById('root')).render(location.pathname.endsWith('/bio.html') ? <Bio/> : <Home/>);


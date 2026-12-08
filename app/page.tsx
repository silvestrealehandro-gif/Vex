"use client";

import { useMemo, useRef, useState } from "react";
import {
  Activity, ArrowDownToLine, ArrowLeft, ArrowRight, BadgeCheck, Bell, Bolt,
  Check, ChevronDown, CircleHelp, Clapperboard, Clock3, Coins, CreditCard,
  FileImage, Film, FolderOpen, Gauge, Image as ImageIcon, LayoutDashboard,
  Menu, MessageSquareText, MoreHorizontal, Play, Plus, Search, Settings,
  ShieldCheck, Sparkles, Upload, WandSparkles, X, Zap
} from "lucide-react";

type View = "overview" | "video" | "image" | "ads" | "gallery" | "plans";
type Project = { id: number; title: string; type: string; date: string; status: string; tone: string };

const initialProjects: Project[] = [
  { id: 1, title: "Tênis Urban — campanha", type: "Vídeo", date: "Hoje, 10:42", status: "Concluído", tone: "pink" },
  { id: 2, title: "Sérum facial — foto de produto", type: "Imagem", date: "Ontem, 16:20", status: "Concluído", tone: "violet" },
  { id: 3, title: "Bolsa minimalista — anúncio", type: "Anúncio", date: "Ontem, 11:08", status: "Concluído", tone: "blue" },
];

const navItems: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Visão geral", icon: LayoutDashboard },
  { id: "video", label: "Criar vídeo", icon: Film },
  { id: "image", label: "Criar imagem", icon: ImageIcon },
  { id: "ads", label: "Criar anúncio", icon: MessageSquareText },
  { id: "gallery", label: "Minha galeria", icon: FolderOpen },
];

export default function Home() {
  const [view, setView] = useState<View>("overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [credits, setCredits] = useState(185);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [productName, setProductName] = useState("");
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Comercial premium");
  const [format, setFormat] = useState("9:16 · Vertical");
  const [duration, setDuration] = useState("5 segundos");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [uploadedName, setUploadedName] = useState("");
  const [adText, setAdText] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const pageTitle = useMemo(() => ({
    overview: "Visão geral", video: "Criar vídeo", image: "Criar imagem",
    ads: "Criar anúncio", gallery: "Minha galeria", plans: "Planos e créditos"
  }[view]), [view]);

  function go(next: View) {
    setView(next);
    setMobileMenu(false);
    setNotice("");
  }

  function runDemo(kind: "Vídeo" | "Imagem" | "Anúncio") {
    const cost = kind === "Vídeo" ? 10 : kind === "Imagem" ? 2 : 1;
    if (credits < cost) {
      setNotice("Créditos insuficientes para esta demonstração.");
      return;
    }
    if (kind !== "Anúncio" && !uploadedName) {
      setNotice("Adicione uma imagem de referência antes de continuar.");
      return;
    }
    setBusy(true);
    setNotice("Preparando sua criação de demonstração...");
    window.setTimeout(() => {
      setCredits((c) => c - cost);
      setProjects((p) => [{ id: Date.now(), title: productName || (kind + " sem título"), type: kind, date: "Agora", status: "Demonstração", tone: kind === "Vídeo" ? "pink" : kind === "Imagem" ? "violet" : "blue" }, ...p]);
      setBusy(false);
      setNotice("Demonstração concluída! A geração real será ativada após conectar um provedor de IA.");
    }, 1100);
  }

  function uploadFile(file?: File) {
    if (!file) return;
    setUploadedName(file.name);
    setNotice("Arquivo selecionado: " + file.name);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><span>VEXORA<span className="brand-ai"> AI</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${view === id ? "active" : ""}`} onClick={() => go(id)}>
              <Icon size={18}/><span>{label}</span>{id === "gallery" && <span className="nav-count">{projects.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-spacer"/>
        <div className="credit-card">
          <div className="credit-card-top"><span className="credit-icon"><Zap size={16}/></span><span>SEU SALDO</span><MoreHorizontal size={17}/></div>
          <div className="credit-number">{credits} <small>créditos</small></div>
          <div className="credit-track"><span style={{width: `${Math.min(100, credits / 3)}%`}}/></div>
          <button className="buy-credit" onClick={() => go("plans")}>Adicionar créditos <ArrowRight size={15}/></button>
        </div>
        <button className="nav-item settings-link" onClick={() => setNotice("Configurações de conta estarão disponíveis na próxima etapa.")}><Settings size={18}/>Configurações</button>
        <div className="profile"><div className="avatar">V</div><div className="profile-copy"><b>Minha conta</b><span>Plano Start · Demo</span></div><MoreHorizontal size={18}/></div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Abrir menu"><Menu/></button>
          <div className="breadcrumb">Workspace <span>/</span> <b>{pageTitle}</b></div>
          <div className="top-actions"><span className="status-pill"><i/> Todos os sistemas operacionais</span><button className="icon-btn" aria-label="Notificações"><Bell size={18}/></button><div className="top-avatar">V</div></div>
        </header>

        <div className="content">
          {view === "overview" && <Overview credits={credits} projects={projects} go={go}/>}
          {view === "video" && <Creator kind="video" busy={busy} notice={notice} uploadedName={uploadedName} productName={productName} setProductName={setProductName} prompt={prompt} setPrompt={setPrompt} style={style} setStyle={setStyle} format={format} setFormat={setFormat} duration={duration} setDuration={setDuration} fileRef={fileRef} uploadFile={uploadFile} runDemo={() => runDemo("Vídeo")}/>}
          {view === "image" && <Creator kind="image" busy={busy} notice={notice} uploadedName={uploadedName} productName={productName} setProductName={setProductName} prompt={prompt} setPrompt={setPrompt} style={style} setStyle={setStyle} format={format} setFormat={setFormat} duration={duration} setDuration={setDuration} fileRef={fileRef} uploadFile={uploadFile} runDemo={() => runDemo("Imagem")}/>}
          {view === "ads" && <Ads adText={adText} setAdText={setAdText} productName={productName} setProductName={setProductName} busy={busy} notice={notice} runDemo={() => runDemo("Anúncio")}/>}
          {view === "gallery" && <Gallery projects={projects}/>}
          {view === "plans" && <Plans credits={credits} setCredits={setCredits}/>}
          {notice && <div className="toast"><Activity size={16}/>{notice}<button onClick={() => setNotice("")} aria-label="Fechar"><X size={15}/></button></div>}
          <footer className="footer"><span>© 2026 VEXORA AI</span><span>Feito para quem transforma criatividade em vendas.</span><button><CircleHelp size={14}/> Central de ajuda</button></footer>
        </div>
      </section>
    </main>
  );
}

function Overview({ credits, projects, go }: { credits: number; projects: Project[]; go: (v: View) => void }) {
  return <div className="page-stack">
    <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> SEU ESTÚDIO CRIATIVO</div><h1>Transforme produtos<br/><span>em conteúdo que vende.</span></h1><p>Crie fotos, vídeos e anúncios profissionais com inteligência artificial.</p></div><div className="welcome-orb"><div className="orb-inner"><WandSparkles size={37}/></div></div></section>
    <section className="metric-grid"><div className="metric-card"><div className="metric-icon pink"><Coins size={19}/></div><span>Créditos disponíveis</span><b>{credits}</b><small>Use em suas criações</small></div><div className="metric-card"><div className="metric-icon purple"><FolderOpen size={19}/></div><span>Projetos criados</span><b>{projects.length}</b><small>Na sua galeria</small></div><div className="metric-card"><div className="metric-icon blue"><Gauge size={19}/></div><span>Plano atual</span><b className="metric-plan">Start</b><small>Espaço para crescer</small></div></section>
    <section><div className="section-heading"><div><h2>O que vamos criar hoje?</h2><p>Escolha uma ferramenta para começar.</p></div><span className="section-tag"><Bolt size={13}/> FERRAMENTAS IA</span></div>
      <div className="tool-grid">
        <ToolCard icon={<Film/>} title="Product Video" desc="Transforme fotos de produtos em vídeos curtos e envolventes." tag="MAIS PROCURADO" tone="pink" action="Criar vídeo" onClick={() => go("video")}/>
        <ToolCard icon={<ImageIcon/>} title="Product Photo" desc="Crie imagens comerciais com cenários e iluminação profissional." tag="IMAGENS" tone="purple" action="Criar imagem" onClick={() => go("image")}/>
        <ToolCard icon={<MessageSquareText/>} title="Ad Creator" desc="Gere textos, chamadas e roteiros para divulgar seus produtos." tag="VENDAS" tone="blue" action="Criar anúncio" onClick={() => go("ads")}/>
      </div>
    </section>
    <section><div className="section-heading"><div><h2>Projetos recentes</h2><p>Continue de onde você parou.</p></div><button className="text-button" onClick={() => go("gallery")}>Ver galeria <ArrowRight size={15}/></button></div><div className="recent-list">{projects.slice(0,3).map(p => <ProjectRow key={p.id} project={p}/>)}</div></section>
    <section className="promo-banner"><div><div className="eyebrow"><Sparkles size={13}/> VEXORA PRO</div><h2>Mais ideias. Mais conteúdo.<br/>Mais possibilidades.</h2><p>Conheça os planos e encontre o volume ideal para sua produção.</p><button className="button-primary" onClick={() => go("plans")}>Ver planos <ArrowRight size={16}/></button></div><div className="promo-shape"><Zap size={60}/></div></section>
  </div>;
}

function ToolCard({ icon, title, desc, tag, tone, action, onClick }: { icon: React.ReactNode; title: string; desc: string; tag: string; tone: string; action: string; onClick: () => void }) {
  return <article className={`tool-card ${tone}`}><div className="tool-card-top"><div className="tool-icon">{icon}</div><span>{tag}</span></div><h3>{title}</h3><p>{desc}</p><button onClick={onClick}>{action}<ArrowRight size={15}/></button><div className="card-glow"/></article>;
}

type CreatorProps = {
  kind: "video" | "image"; busy: boolean; notice: string; uploadedName: string; productName: string;
  setProductName: (v: string) => void; prompt: string; setPrompt: (v: string) => void;
  style: string; setStyle: (v: string) => void; format: string; setFormat: (v: string) => void;
  duration: string; setDuration: (v: string) => void; fileRef: React.RefObject<HTMLInputElement>;
  uploadFile: (f?: File) => void; runDemo: () => void;
};
function Creator(p: CreatorProps) {
  const video = p.kind === "video";
  return <div className="page-stack narrow"><div className="page-intro"><div className="eyebrow"><Sparkles size={14}/> {video ? "PRODUCT VIDEO AI" : "PRODUCT PHOTO AI"}</div><h1>{video ? "Dê movimento aos seus produtos." : "Crie fotos que valorizam seus produtos."}</h1><p>{video ? "Envie uma imagem e prepare uma ideia de vídeo para sua campanha." : "Transforme uma foto simples em uma imagem com aparência profissional."}</p></div>
    <div className="creator-layout"><section className="panel form-panel"><div className="panel-title"><span className="step-number">01</span><div><h3>Imagem do produto</h3><p>Escolha uma foto nítida do produto.</p></div></div>
      <input ref={p.fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={e => p.uploadFile(e.target.files?.[0])}/>
      <button className="upload-zone" onClick={() => p.fileRef.current?.click()}><span className="upload-symbol"><Upload size={22}/></span><b>{p.uploadedName || "Clique para enviar uma imagem"}</b><small>PNG, JPG ou WEBP · até 10 MB</small><span className="upload-cta">Selecionar arquivo</span></button>
      <label className="field-label">Nome do produto</label><input className="field" value={p.productName} onChange={e => p.setProductName(e.target.value)} placeholder="Ex.: Tênis Urban branco"/>
      <label className="field-label">Descreva o resultado desejado</label><textarea className="field textarea" value={p.prompt} onChange={e => p.setPrompt(e.target.value)} placeholder={video ? "Ex.: câmera se aproxima lentamente, mostrando os detalhes do tênis..." : "Ex.: fundo minimalista, iluminação de estúdio, sombra suave..."}/>
      <div className="two-fields"><div><label className="field-label">Estilo</label><select className="field" value={p.style} onChange={e => p.setStyle(e.target.value)}><option>Comercial premium</option><option>Minimalista</option><option>Lifestyle</option><option>Estúdio clean</option><option>Cinematográfico</option></select></div><div><label className="field-label">Formato</label><select className="field" value={p.format} onChange={e => p.setFormat(e.target.value)}><option>9:16 · Vertical</option><option>1:1 · Quadrado</option><option>16:9 · Horizontal</option><option>4:5 · Retrato</option></select></div></div>
      {video && <><label className="field-label">Duração desejada</label><div className="choice-row">{["5 segundos","8 segundos","10 segundos"].map(d => <button key={d} className={`choice ${p.duration === d ? "selected" : ""}`} onClick={() => p.setDuration(d)}>{d}</button>)}</div></>}
      <div className="generation-note"><ShieldCheck size={16}/> Esta é uma prévia da experiência. Nenhuma API de IA está conectada ainda.</div>
      <button className="button-primary full-button" disabled={p.busy} onClick={p.runDemo}>{p.busy ? <><span className="spinner"/> Preparando...</> : <><WandSparkles size={17}/> {video ? "Gerar vídeo de demonstração · 10 créditos" : "Gerar imagem de demonstração · 2 créditos"}</>}</button>
    </section>
    <aside className="panel preview-panel"><div className="preview-head"><b>Pré-visualização</b><span>PREVIEW</span></div><div className={`preview-stage ${video ? "video-stage" : "image-stage"}`}><div className="preview-art"><div className="art-ring"/><div className="art-product"><PackageIllustration/></div><span className="art-label">{video ? "PRODUCT VIDEO" : "PRODUCT PHOTO"}</span></div><div className="preview-overlay"><span><Play size={13} fill="currentColor"/> {video ? "5–10s" : "Imagem"}</span><span>{p.format.split(" · ")[0]}</span></div></div><div className="preview-info"><b>{p.productName || "Seu produto aparecerá aqui"}</b><p>{p.prompt || "Sua descrição e as configurações selecionadas serão usadas na geração."}</p></div><div className="preview-tip"><Sparkles size={16}/><span><b>Dica VEXORA</b> Use imagens bem iluminadas, com o produto inteiro visível e sem textos sobrepostos.</span></div></aside></div>
  </div>;
}
function PackageIllustration() { return <div className="shoe-shape"><div className="shoe-upper"/><div className="shoe-sole"/><div className="shoe-laces"/></div>; }

function Ads({ adText, setAdText, productName, setProductName, busy, notice, runDemo }: { adText: string; setAdText: (v: string) => void; productName: string; setProductName: (v: string) => void; busy: boolean; notice: string; runDemo: () => void }) {
  const [channel, setChannel] = useState("Instagram");
  const [tone, setTone] = useState("Persuasivo");
  const [generated, setGenerated] = useState(false);
  return <div className="page-stack narrow"><div className="page-intro"><div className="eyebrow"><Sparkles size={14}/> AD CREATOR AI</div><h1>Ideias que viram anúncios.</h1><p>Crie textos comerciais para apresentar seus produtos com clareza e personalidade.</p></div><div className="panel ad-panel"><div className="panel-title"><span className="step-number">01</span><div><h3>Sobre seu produto</h3><p>Conte o que você está vendendo.</p></div></div><label className="field-label">Nome do produto</label><input className="field" value={productName} onChange={e => setProductName(e.target.value)} placeholder="Ex.: Garrafa térmica 1 litro"/><label className="field-label">Principais benefícios e características</label><textarea className="field textarea" value={adText} onChange={e => setAdText(e.target.value)} placeholder="Ex.: mantém a bebida gelada, tampa antivazamento, design moderno..."/><div className="two-fields"><div><label className="field-label">Canal</label><select className="field" value={channel} onChange={e => setChannel(e.target.value)}><option>Instagram</option><option>TikTok</option><option>Facebook</option><option>WhatsApp</option></select></div><div><label className="field-label">Tom de comunicação</label><select className="field" value={tone} onChange={e => setTone(e.target.value)}><option>Persuasivo</option><option>Descontraído</option><option>Premium</option><option>Direto e objetivo</option></select></div></div><div className="generation-note"><ShieldCheck size={16}/> Demonstração local: o texto abaixo é um exemplo, não uma resposta de IA conectada.</div><button className="button-primary full-button" disabled={busy} onClick={() => { runDemo(); setGenerated(true); }}> <WandSparkles size={17}/> Criar anúncio de demonstração · 1 crédito</button>{generated && <div className="generated-copy"><div className="generated-head"><b>Prévia de anúncio</b><span>{channel} · {tone}</span></div><h3>{productName || "Seu próximo produto favorito"} ✨</h3><p>{adText || "Design pensado para facilitar sua rotina, com praticidade e estilo em cada detalhe."}</p><p>Descubra uma nova forma de aproveitar o seu dia. Garanta o seu!</p><button className="text-button" onClick={() => navigator.clipboard?.writeText(`${productName}\\n${adText}\\nDescubra uma nova forma de aproveitar o seu dia. Garanta o seu!`)}><ArrowDownToLine size={15}/> Copiar texto</button></div>}</div></div>;
}

function Gallery({ projects }: { projects: Project[] }) {
  return <div className="page-stack"><div className="page-intro"><div className="eyebrow"><FolderOpen size={14}/> SEUS ARQUIVOS</div><h1>Minha galeria</h1><p>Todos os seus projetos em um só lugar.</p></div><div className="gallery-toolbar"><div className="search-box"><Search size={16}/><input placeholder="Buscar projetos..."/></div><button className="filter-button"><ChevronDown size={15}/> Todos os tipos</button></div><div className="gallery-grid">{projects.map(p => <article className="gallery-card" key={p.id}><div className={`gallery-art ${p.tone}`}><div className="gallery-art-orb"/>{p.type === "Vídeo" ? <Film size={32}/> : p.type === "Imagem" ? <ImageIcon size={32}/> : <MessageSquareText size={32}/>}<span>{p.type.toUpperCase()}</span></div><div className="gallery-card-info"><div><b>{p.title}</b><small>{p.date} · {p.status}</small></div><button aria-label="Mais opções"><MoreHorizontal size={18}/></button></div></article>)}</div>{projects.length === 0 && <div className="empty-state"><FolderOpen size={32}/><b>Nenhum projeto por aqui ainda</b><span>Suas criações aparecerão nesta galeria.</span></div>}</div>;
}

function ProjectRow({ project }: { project: Project }) {
  return <div className="project-row"><div className={`project-thumb ${project.tone}`}>{project.type === "Vídeo" ? <Film size={18}/> : project.type === "Imagem" ? <ImageIcon size={18}/> : <MessageSquareText size={18}/>}</div><div className="project-name"><b>{project.title}</b><span>{project.type} · {project.date}</span></div><span className="project-status"><i/>{project.status}</span><button className="row-more" aria-label="Mais opções"><MoreHorizontal size={18}/></button></div>;
}

function Plans({ credits, setCredits }: { credits: number; setCredits: (n: number) => void }) {
  const [selected, setSelected] = useState("Pro");
  return <div className="page-stack"><div className="page-intro"><div className="eyebrow"><Zap size={14}/> PLANOS VEXORA</div><h1>Escolha seu ritmo de criação.</h1><p>Planos demonstrativos. O checkout real será integrado posteriormente.</p></div><div className="plans-grid">{[{name:"Start",price:"29,90",amount:100,desc:"Para começar a criar."},{name:"Pro",price:"59,90",amount:300,desc:"Para quem cria com frequência."},{name:"Business",price:"119,90",amount:800,desc:"Para vendedores em escala."}].map(plan => <article className={`plan-card ${plan.name === "Pro" ? "featured" : ""}`} key={plan.name}>{plan.name === "Pro" && <span className="popular-tag">MAIS ESCOLHIDO</span>}<span className="plan-name">{plan.name}</span><div className="plan-price">R$ {plan.price}<small>/mês</small></div><p>{plan.desc}</p><div className="plan-credits"><Zap size={16}/><b>{plan.amount} créditos</b> / mês</div><button className={selected === plan.name ? "button-primary full-button" : "button-secondary full-button"} onClick={() => { setSelected(plan.name); setCredits(credits + plan.amount); }}>{selected === plan.name ? "Adicionar créditos de demonstração" : "Selecionar plano"}</button><small className="plan-foot">Simulação local · sem cobrança</small></article>)}</div></div>;
}

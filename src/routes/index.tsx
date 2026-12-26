import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, Zap, Sun, PlugZap, Smartphone, Droplets, ShieldCheck, Network, Menu, X, Plus, Leaf } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import green from "@/assets/green.asset.json";
import placas from "@/assets/placas.asset.json";
import mob from "@/assets/mob.asset.json";
import telecom from "@/assets/telecom.asset.json";
import aqua from "@/assets/aqua.asset.json";
import seguros from "@/assets/seguros.asset.json";
import expansao from "@/assets/expansao.asset.json";
import hero from "@/assets/hero.asset.json";
import logo from "@/assets/igreen-logo.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "iGreen Energy | Soluções com Clébio Freitas" },
    { name: "description", content: "Conheça o ecossistema iGreen com Clébio Freitas: energia, mobilidade elétrica, telefonia, água, proteção e oportunidades de licenciamento." },
    { property: "og:title", content: "iGreen Energy | Soluções com Clébio Freitas" },
    { property: "og:description", content: "Um ecossistema de soluções para transformar o seu dia a dia. Conheça as conexões iGreen." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Index,
});

const solutions = [
  { id: "conexao-green", title: "Conexão Green", category: "ENERGIA", description: "Conheça uma nova forma de economizar na conta de energia da sua casa ou empresa.", image: green.url, icon: Zap },
  { id: "energia-solar", title: "Placas e Energia Solar", category: "GERAÇÃO SOLAR", description: "Soluções de geração solar para conectar o seu imóvel a uma energia mais sustentável.", image: placas.url, icon: Sun },
  { id: "conexao-mob", title: "Conexão Mob", category: "MOBILIDADE", description: "Mobilidade elétrica e eletropostos. Uma conexão com o futuro dos seus caminhos.", image: mob.url, icon: PlugZap },
  { id: "telefonia", title: "Telefonia", category: "CONECTIVIDADE", description: "Soluções de telefonia para manter você conectado ao que realmente importa.", image: telecom.url, icon: Smartphone },
  { id: "conexao-aqua", title: "Conexão Aqua", category: "ÁGUA", description: "Conheça o bloqueador de ar para instalações hidráulicas no portal Conexão Aqua.", image: aqua.url, icon: Droplets, href: "https://wa-order-wizard.lovable.app" },
  { id: "seguro-auto", title: "Seguro Auto", category: "PROTEÇÃO", description: "Soluções de proteção veicular para trazer mais tranquilidade ao seu dia a dia.", image: seguros.url, icon: ShieldCheck },
  { id: "expansao-igreen", title: "Expansão iGreen", category: "OPORTUNIDADE", description: "Conheça o modelo de licenciamento e descubra novas possibilidades de empreender.", image: expansao.url, icon: Network },
];
const nav = [["Soluções", "solucoes"], ["Sobre a iGreen", "sobre"], ["Seja um licenciado", "expansao"], ["Contato", "contato"]] as const;

function Brand() {
  return <div className="brand-text"><img src={logo.url} alt="iGreen Energy" width={1080} height={298} className="brand-logo" /><small>CLÉBIO FREITAS · LICENCIADO</small></div>;
}
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<(typeof solutions)[number] | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  useEffect(() => setReady(true), []);
  return <div className="portal">
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <header className="portal-header">
      <div className="container header-inner">
        <a href="#inicio" aria-label="iGreen Energy — início"><Brand /></a>
        <nav aria-label="Navegação principal" className="desktop-nav">{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <a className="button primary header-cta" href="#solucoes">Conheça as soluções <ArrowUpRight size={17} /></a>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="menu-mobile" disabled={!ready} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
      {menuOpen && <nav id="menu-mobile" aria-label="Navegação móvel" className="mobile-nav">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={18} /></a>)}</nav>}
    </header>
    <main id="conteudo">
      <section id="inicio" className="portal-hero container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> O FUTURO É FEITO DE CONEXÕES</p>
          <h1>Um ecossistema de soluções para <span>transformar</span> o seu dia a dia.</h1>
          <p className="hero-description">Conheça soluções em energia, mobilidade, conectividade, água e proteção. Tudo conectado a novas possibilidades.</p>
          <div className="hero-actions"><a href="#solucoes" className="button primary">Conheça nossas soluções <ArrowUpRight size={20} /></a><a href="#expansao" className="button outline">Seja um licenciado <ArrowRight size={18} /></a></div>
          <div className="representative"><div className="representative-avatar">CF</div><div><strong>Clébio Freitas</strong><span>Seu ponto de conexão com a iGreen Energy</span></div></div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <img src={hero.url} alt="Imagem ilustrativa de usina solar cercada por natureza" width={440} height={440} fetchPriority="high" className="hero-photo" />
          <div className="visual-top"><Leaf size={18} /> Tecnologia que conecta.</div>
          <div className="visual-bottom"><span className="visual-icon"><Zap size={24} /></span><div><small>UM NOVO OLHAR PARA O FUTURO</small><strong>Mais conexões.<br />Novas possibilidades.</strong></div><ArrowUpRight size={25} /></div>
          <span className="visual-plus"><Plus size={32} /></span>
        </div>
      </section>
      <div className="ecosystem-strip"><div className="container strip-inner">{["Energia", "Mobilidade", "Conectividade", "Água", "Proteção", "Oportunidades"].map(label => <span key={label}><Plus size={15} />{label}</span>)}</div></div>
      <section id="solucoes" className="container section-space">
        <div className="section-heading"><div><p className="eyebrow">NOSSAS SOLUÇÕES</p><h2>Diferentes necessidades.<br /><span>Um só ecossistema.</span></h2></div><p>Encontre a conexão certa para você,<br className="desktop-break" /> sua casa ou sua empresa.</p></div>
        <div className="solutions-grid">{solutions.map((solution, i) => {
          const Icon = solution.icon;
          return <article className={`solution-card ${i === 6 ? "expansion-card" : ""}`} key={solution.id} data-vertical={solution.id}>
            <div className="solution-image"><img src={solution.image} alt={`Imagem ilustrativa de ${solution.title}`} width={440} height={440} loading="lazy" /><span className="category">{solution.category}</span><span className="card-number">0{i+1}</span></div>
            <div className="solution-content"><div className="solution-title"><Icon size={21} /><h3>{solution.title}</h3></div><p>{solution.description}</p>{"href" in solution ? <a href={solution.href} target="_blank" rel="noopener noreferrer" className="card-link" aria-label="Acessar portal Conexão Aqua">Acessar portal Aqua <ArrowUpRight size={19} /></a> : <button type="button" className="card-link" disabled={!ready} onClick={() => setSelected(solution)} aria-label={`Conhecer ${solution.title}`}>Conheça a solução <ArrowUpRight size={19} /></button>}</div>
          </article>;
        })}</div>
        <p className="image-disclaimer">Imagens ilustrativas. Condições e disponibilidade de cada solução devem ser confirmadas.</p>
      </section>
      <section id="sobre" className="about-section"><div className="container about-grid"><div><p className="eyebrow">SOBRE A iGREEN</p><h2>Conexões que fazem<br /><span>a vida acontecer.</span></h2></div><div><p className="about-lead">Tecnologia, serviços e oportunidades em um ecossistema que aproxima pessoas e soluções.</p><p>A iGreen integra diferentes soluções para acompanhar as necessidades de pessoas e empresas. Da energia à conectividade, cada conexão abre uma nova possibilidade para o seu dia a dia.</p><a href="https://igreenenergy.com.br" target="_blank" rel="noopener noreferrer" className="text-link">Conheça o site institucional <ArrowUpRight size={18} /></a></div></div><div className="container about-values"><span><Leaf size={22} /> Sustentabilidade</span><span><Network size={22} /> Conexão</span><span><Zap size={22} /> Tecnologia</span></div></section>
      <section id="expansao" className="container section-space"><div className="expansion-banner"><div><p className="eyebrow">EXPANSÃO iGREEN</p><h2>Seu próximo passo<br />pode ser uma <span>nova conexão.</span></h2><p>Conheça o modelo de negócio iGreen e as possibilidades de atuar como licenciado. Uma conversa pode abrir novos caminhos.</p><button type="button" className="button primary" onClick={() => setSelected(solutions.find(s => s.id === "expansao-igreen") ?? null)}>Quero conhecer a oportunidade <ArrowUpRight size={20} /></button></div><div className="expansion-art" aria-hidden="true"><Network size={130} strokeWidth={0.7} /><span>IDEIAS. PESSOAS. POSSIBILIDADES.</span></div></div></section>
      <section id="contato" className="container contact-section"><div><p className="eyebrow">VAMOS NOS CONECTAR?</p><h2>Encontre a sua próxima solução.</h2><p>Clébio Freitas · Licenciado independente iGreen Energy</p></div><button type="button" className="button outline" onClick={() => setContactOpen(true)}>Fale com Clébio Freitas <ArrowUpRight size={20} /></button></section>
    </main>
    <footer className="portal-footer"><div className="container footer-grid"><div><Brand /><p>Conectando você a soluções<br />e novas oportunidades.</p></div><div><h3>Navegação</h3>{nav.map(([label,id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div><div><h3>Soluções</h3>{solutions.map(s => "href" in s ? <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer">{s.title} ↗</a> : <button type="button" key={s.id} onClick={() => setSelected(s)}>{s.title}</button>)}</div><div><h3>Operação responsável</h3><p>Clébio Freitas<br />Licenciado independente<br />iGreen Energy</p><button type="button" className="text-link" onClick={() => setContactOpen(true)}>Informações de contato <ArrowUpRight size={16} /></button></div></div><div className="container footer-bottom"><span>© 2026 Clébio Freitas. Todos os direitos reservados.</span><span>Portal independente de licenciado. Não é o site oficial da iGreen.</span></div></footer>
    <Dialog open={!!selected || contactOpen} onOpenChange={open => { if (!open) { setSelected(null); setContactOpen(false); } }}><DialogContent className="portal-dialog"><p className="eyebrow">{selected ? "CONEXÃO iGREEN" : "CONTATO"}</p><DialogTitle>{selected?.title ?? "Fale com Clébio Freitas"}</DialogTitle><DialogDescription>{selected?.description ?? "Clébio Freitas é o responsável por esta operação independente iGreen Energy."}</DialogDescription><div className="dialog-note"><strong>{selected ? "Em breve, mais sobre esta solução." : "Estamos preparando este canal."}</strong><p>{selected ? "A página dedicada e o atendimento desta solução serão disponibilizados na próxima etapa do portal." : "Os contatos e as redes sociais serão disponibilizados após a confirmação dos dados do licenciado."}</p></div><p className="dialog-footnote">Nesta prévia, não coletamos nem enviamos seus dados.</p></DialogContent></Dialog>
  </div>;
}

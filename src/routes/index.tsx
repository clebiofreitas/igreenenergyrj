import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Droplets, Leaf, Menu, MessageCircle, Network, PlugZap, ShieldCheck, Smartphone, Sun, X, Zap, type LucideIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { whatsAppUrl, whatsappMessages } from "@/lib/contact";
import aqua from "@/assets/aqua.asset.json";
import expansao from "@/assets/expansao.asset.json";
import green from "@/assets/green.asset.json";
import hero from "@/assets/hero.asset.json";
import logo from "@/assets/igreen-logo.asset.json";
import mob from "@/assets/mob.asset.json";
import placas from "@/assets/placas.asset.json";
import seguros from "@/assets/seguros.asset.json";
import telecom from "@/assets/telecom.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "iGreen Energy | Clébio Freitas — Licenciado Autorizado" },
    { name: "description", content: "Conheça o ecossistema iGreen: energia, telefonia, proteção e mobilidade. Fale com Clébio Freitas, Licenciado Autorizado, pelo WhatsApp." },
    { property: "og:title", content: "iGreen Energy | Clébio Freitas" },
    { property: "og:description", content: "Ecossistema de soluções que conecta pessoas. Atendimento independente com Clébio Freitas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Index,
});

type GroupId = "energia" | "mobilidade" | "conectividade" | "agua" | "protecao" | "expansao";
type ContactAction =
  | { type: "whatsapp"; message: string }
  | { type: "external"; href: string };
type Solution = {
  id: string;
  group: GroupId;
  title: string;
  category: string;
  description: string;
  details: string[];
  image: string;
  icon: LucideIcon;
  action: ContactAction;
};

const solutions: Solution[] = [
  {
    id: "conexao-placas", group: "energia", title: "Conexão Placas", category: "PAINÉIS SOLARES",
    description: "Gere sua própria energia com um projeto de painéis solares. Projeto, instalação e suporte de acordo com as necessidades do imóvel.",
    details: [], image: placas.url, icon: Sun,
    action: { type: "whatsapp", message: whatsappMessages.placas },
  },

  {
    id: "conexao-green",
    group: "energia",
    title: "Conexão Green",
    category: "ENERGIA",
    description:
      "Energia sustentável para residências e pequenas empresas, sem investimento inicial. Uma alternativa para reduzir custos, conforme o perfil de consumo e as condições de adesão.",
    details: [
      "Sem investimento e sem burocracia.",
      "Energia sustentável para o seu dia a dia.",
      "Cashback por cada indicação válida, conforme as regras do programa.",
      "Desconto de até 20% todo mês, conforme as condições de adesão.",
    ],
    image: green.url,
    icon: Zap,
    action: { type: "whatsapp", message: whatsappMessages.green },
  },
  {
    id: "conexao-livre",
    group: "energia",
    title: "Conexão Livre",
    category: "MERCADO LIVRE DE ENERGIA",
    description:
      "Reduza os custos de energia da sua empresa sem investimento, com migração simples e gestão da iGreen no Mercado Livre de Energia.",
    details: [
      "Para empresas que podem migrar ao Mercado Livre de Energia.",
      "Migração simples e segura, conduzida pela iGreen.",
      "Sem investimento inicial.",
      "Análise das condições e do potencial de economia antes da contratação.",
    ],
    image: green.url,
    icon: Zap,
    action: { type: "whatsapp", message: whatsappMessages.livre },
  },
  {
    id: "placas-energia-solar",
    group: "energia",
    title: "Conexão Solar",
    category: "GERAÇÃO SOLAR",
    description:
      "Tenha energia solar sem investimento inicial. A instalação e a transferência do sistema ao final do contrato dependem de análise e das condições contratadas.",
    details: [
      "Conexão Placas: projeto, instalação e suporte, com atuação em todo o Brasil.",
      "Conexão Placas apresenta economia de até 90%, conforme o projeto e o consumo.",
      "Conexão Solar: painéis instalados sem investimento inicial.",
      "Na Conexão Solar, o sistema passa a ser seu ao final do contrato, conforme suas condições.",
    ],
    image: placas.url,
    icon: Sun,
    action: { type: "whatsapp", message: whatsappMessages.placas },
  },
  {
    id: "conexao-bess",
    group: "energia",
    title: "Conexão BESS",
    category: "ARMAZENAMENTO DE ENERGIA",
    description:
      "Baterias que armazenam energia fora do horário de ponta e fornecem energia quando ela está mais cara ou quando a luz cai.",
    details: [
      "Para empresas de média e alta tensão.",
      "Menos energia comprada no horário de ponta.",
      "Ajuda a controlar a demanda contratada.",
      "Backup em milissegundos para cargas prioritárias, conforme o projeto.",
      "Análise técnica e proposta feitas pela iGreen.",
    ],
    image: green.url,
    icon: PlugZap,
    action: { type: "whatsapp", message: whatsappMessages.bess },
  },
  {
    id: "conexao-mob",
    group: "mobilidade",
    title: "Conexão Mob",
    category: "MOBILIDADE ELÉTRICA",
    description:
      "Mobilidade elétrica em um ecossistema que conecta eletropostos e recargas, com opções de carregadores de 7 kW, 40 kW e 80 kW.",
    details: [
      "Eletropostos com opções de 7 kW, 40 kW e 80 kW.",
      "Aplicativo para localizar, iniciar e acompanhar recargas.",
      "Consulte compatibilidade, localização e condições de uso.",
    ],
    image: mob.url,
    icon: PlugZap,
    action: { type: "whatsapp", message: whatsappMessages.mob },
  },
  {
    id: "telefonia",
    group: "conectividade",
    title: "Telecom",
    category: "CONECTIVIDADE",
    description:
      "Planos de telefonia e internet de alta velocidade com cobertura 5G, dados que acumulam e opções sem fidelidade.",
    details: [
      "iGreen MultiRede: um só chip com as redes das principais operadoras do país, escolhendo automaticamente o melhor sinal.",
      "Oferta MultiRede apresentada no material: 25 GB, ligações e WhatsApp ilimitados por R$ 99,90 por mês.",
      "Sem fidelidade, dados que acumulam e cashback por indicação válida.",
      "Consulte cobertura, regras e condições vigentes.",
    ],
    image: telecom.url,
    icon: Smartphone,
    action: { type: "whatsapp", message: whatsappMessages.telefonia },
  },
  {
    id: "conexao-aqua",
    group: "agua",
    title: "Conexão Aqua",
    category: "ÁGUA",
    description:
      "Dispositivo bloqueador de ar instalado após o hidrômetro: permite a passagem da água e bloqueia a passagem do ar, com regulagem de pressão.",
    details: [
      "Instalação depois do hidrômetro, no modelo plug and play.",
      "A solução apresenta redução de até 30% na conta de água, conforme as condições da instalação.",
      "Conheça o produto e suas condições no portal independente Conexão Aqua.",
    ],
    image: aqua.url,
    icon: Droplets,
    action: { type: "external", href: "https://wa-order-wizard.lovable.app" },
  },
  {
    id: "seguro-auto",
    group: "protecao",
    title: "Conexão Seguros",
    category: "PROTEÇÃO VEICULAR",
    description:
      "Segurança para você e seu carro contra os imprevistos do dia a dia, com uma solução simples e sem burocracia.",
    details: [
      "Pagamento mensal e planos flexíveis.",
      "Sem fidelidade.",
      "Cashback por cada indicação válida, conforme as regras vigentes.",
      "Coberturas, exclusões e condições devem ser verificadas na proposta e no contrato.",
    ],
    image: seguros.url,
    icon: ShieldCheck,
    action: { type: "whatsapp", message: whatsappMessages.seguro },
  },
  {
    id: "igreen-club",
    group: "protecao",
    title: "iGreen Club+",
    category: "SAÚDE E BENEFÍCIOS",
    description:
      "Médico no celular quando você precisar, com telemedicina pelo aplicativo por mensagem, áudio ou vídeo, sem fila e sem sair de casa.",
    details: [
      "Planos a partir de R$ 19,90 por mês, conforme a apresentação do material institucional.",
      "Club+ Duo para duas pessoas e Club+ Total para a família, com cônjuge e filhos.",
      "Descontos em mais de 30 mil marcas.",
      "O iGreen Club continua gratuito para todos os clientes.",
    ],
    image: telecom.url,
    icon: ShieldCheck,
    action: { type: "whatsapp", message: whatsappMessages.club },
  },
  {
    id: "expansao-igreen",
    group: "expansao",
    title: "Expansão iGreen",
    category: "LICENCIAMENTO",
    description:
      "Empreenda com a iGreen como licenciado autorizado e conecte pessoas às soluções do ecossistema, com remuneração pelas conexões realizadas.",
    details: [
      "Atuação como licenciado autorizado no ecossistema de soluções.",
      "Remuneração mensal pelas conexões realizadas, conforme os critérios do plano de negócio.",
      "Conheça requisitos, responsabilidades e condições antes de aderir.",
      "Não há garantia de renda ou resultado.",
    ],
    image: expansao.url,
    icon: Network,
    action: { type: "whatsapp", message: whatsappMessages.expansao },
  },
];

const milestones = [
  ["2021", "O início de uma conexão", "Thiago Alexander e Amanda Durante fundam a iGreen em Minas Gerais, com foco em sustentabilidade."],
  ["2023", "Mais capacidade energética", "Aquisição de 50% da iGreen e investimentos em capacidade energética marcam a expansão."],
  ["2024", "Energia encontra conectividade", "A empresa supera 100 mil clientes e inicia a operação iGreen Telecom."],
  ["2025", "O ecossistema cresce", "Mais de 450 mil clientes acompanham a expansão das soluções iGreen."],
  ["2026", "Novos mercados e soluções", "A iGreen supera 1 milhão de clientes, amplia o ecossistema e inicia a expansão internacional."],
] as const;
const stats = [
  ["+45 mil", "licenciados ativos"], ["+R$ 150M", "economia para associados"],
  ["+1.000", "usinas solares em operação"], ["3.000 m²", "sede própria no Brasil"], ["+500", "colaboradores internos"],
] as const;
const nav = [["A empresa", "sobre"], ["História", "historia"], ["Vantagens", "vantagens"], ["Soluções", "solucoes"]] as const;
const order = ["conexao-livre", "conexao-green", "placas-energia-solar", "telefonia", "seguro-auto", "conexao-mob", "conexao-placas", "conexao-bess", "igreen-club", "conexao-aqua", "expansao-igreen"];
const connections = order.flatMap(id => solutions.filter(s => s.id === id));
function Brand() { return <img src={logo.url} alt="iGreen Energy" width={1080} height={298} className="brand-logo" />; }
function WhatsAppLink({ message = whatsappMessages.geral, children = "Falar no WhatsApp", label }: { message?: string; children?: React.ReactNode; label?: string }) {
  return <a className="button primary" href={whatsAppUrl(message)} target="_blank" rel="noopener noreferrer" aria-label={label}><MessageCircle size={21} aria-hidden="true" />{children}<ArrowUpRight size={20} aria-hidden="true" /></a>;
}
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <div className="portal landing">
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <header className="portal-header"><div className="container header-inner">
      <a href="#inicio" aria-label="iGreen Energy — início"><Brand /></a>
      <nav className="desktop-nav" aria-label="Navegação principal">{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <a className="header-contact" href={whatsAppUrl(whatsappMessages.geral)} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} /> Vamos conversar</a>
      <button className="menu-button" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="menu-mobile" disabled={!ready} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </div>{menuOpen && <nav id="menu-mobile" className="mobile-nav" aria-label="Navegação móvel">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={18} /></a>)}</nav>}</header>
    <main id="conteudo">
      <section id="inicio" className="hero-section" aria-labelledby="hero-title">
        <div className="container portal-hero">
          <div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> PESSOAS. TECNOLOGIA. POSSIBILIDADES.</p>
            <h1 id="hero-title">Ecossistema de soluções que <span>conecta pessoas</span></h1>
            <p className="hero-description">Energia, conectividade e proteção para o seu dia a dia. Descubra a solução certa para você ou sua empresa.</p>
            <div className="hero-actions"><WhatsAppLink /><a className="hero-secondary" href="#solucoes">Explorar soluções <ArrowRight size={20} /></a></div>
            <div className="representative"><span className="representative-avatar">CF</span><div><strong>Clébio Freitas</strong><span>Licenciado Autorizado · 21 97017-0553</span></div></div>
          </div>
          <div className="hero-visual"><img src={hero.url} alt="Imagem ilustrativa de usina solar cercada por natureza" width={440} height={440} fetchPriority="high" className="hero-photo" /><div className="visual-top"><Leaf size={22} /> Um futuro mais sustentável</div><div className="visual-bottom"><span className="visual-icon"><Zap size={28} /></span><div><p>UM SÓ ECOSSISTEMA</p><strong>Mais conexões.<br />Novas possibilidades.</strong></div></div></div>
        </div>
        <div className="container stats-panel" aria-label="Indicadores da iGreen">{stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        <p className="container source-note">Indicadores da iGreen divulgados no material institucional de dezembro de 2026; não são resultados deste licenciado.</p>
      </section>
      <section id="sobre" className="section-space company-section" aria-labelledby="company-title"><div className="container company-grid">
        <div><p className="eyebrow">01 / QUEM É A iGREEN ENERGY</p><h2 id="company-title">Diferentes soluções.<br /><span>Uma experiência conectada.</span></h2><p className="section-lead">A iGreen aproxima pessoas e empresas de soluções em energia, telefonia, mobilidade, proteção e benefícios.</p><p>Fundada em Minas Gerais em 2021, a empresa combina sustentabilidade, tecnologia e uma rede de licenciados para ajudar cada cliente a encontrar a conexão adequada.</p><a className="text-link" href="#solucoes">Conheça as conexões <ArrowRight size={20} /></a></div>
        <div className="app-card"><Smartphone size={40} className="feature-icon" /><p className="eyebrow">iGREEN CLUB</p><h3>Suas conexões,<br />no mesmo aplicativo.</h3><p>Acompanhe contas, indicações e benefícios em um só lugar. O aplicativo reúne serviços do ecossistema, com recursos conforme a solução contratada.</p><div className="store-links"><a className="button outline" href="https://apps.apple.com/br/app/igreen-club/id6444493340" target="_blank" rel="noopener noreferrer">App Store <ArrowUpRight size={18} /></a><a className="button outline" href="https://play.google.com/store/apps/details?id=com.embarcadero.iGreenConnect&hl=pt_BR" target="_blank" rel="noopener noreferrer">Google Play <ArrowUpRight size={18} /></a></div></div>
      </div></section>
      <section id="historia" className="container section-space" aria-labelledby="history-title"><p className="eyebrow">02 / HISTÓRIA DA EMPRESA</p><div className="section-heading"><h2 id="history-title">Uma jornada em<br /><span>constante evolução.</span></h2><p>De Minas Gerais a novas conexões.<br />Os principais marcos de 2021 a 2026.</p></div><ol className="company-timeline">{milestones.map(([year, title, description]) => <li key={year}><span className="timeline-year">{year}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol></section>
      <section id="vantagens" className="section-space benefits-section" aria-labelledby="benefits-title"><div className="container"><p className="eyebrow">03 / POR QUE ESCOLHER</p><h2 id="benefits-title">Mais praticidade.<br /><span>Escolhas com orientação.</span></h2><div className="benefits-grid">{[
        { icon: Network, title: "Soluções conectadas", text: "Energia, telefonia e proteção em um ecossistema que acompanha diferentes necessidades." },
        { icon: Smartphone, title: "Tudo mais próximo", text: "Um aplicativo para acompanhar serviços e acessar benefícios, conforme o seu plano." },
        { icon: MessageCircle, title: "Atendimento pessoal", text: "Converse com Clébio Freitas e tire suas dúvidas antes de escolher uma conexão." },
      ].map(item => <article className="benefit-card" key={item.title}><item.icon size={30} className="feature-icon" /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      <div className="recognition-panel"><p className="eyebrow">RECONHECIMENTOS NA TRAJETÓRIA</p><div className="recognition-list">{["Reclame Aqui", "RA1000", "Great Place To Work", "Forbes", "Exame"].map(label => <span key={label}><Check size={18} />{label}</span>)}</div><p className="source-note">Reconhecimentos e destaques apresentados no material institucional de 2026. Referem-se à iGreen, não a esta operação independente.</p></div></div></section>
      <section id="solucoes" className="container section-space" aria-labelledby="solutions-title"><p className="eyebrow">04 / ENCONTRE SUA CONEXÃO</p><div className="section-heading"><h2 id="solutions-title">Uma solução para<br /><span>cada necessidade.</span></h2><p>Abra uma conexão para conhecer<br />e conversar pelo WhatsApp.</p></div>
        <Accordion type="single" collapsible className="connections">{connections.map((solution, index) => <AccordionItem value={solution.id} key={solution.id} className="connection-item"><AccordionTrigger className="connection-trigger" disabled={!ready}><span className="connection-name"><span className="connection-number">{String(index + 1).padStart(2, "0")}</span><solution.icon size={25} aria-hidden="true" /><span>{solution.title}</span></span></AccordionTrigger><AccordionContent className="connection-content"><div className="connection-grid"><img src={solution.image} alt={`Imagem ilustrativa de ${solution.title}`} width={640} height={360} loading="lazy" className="connection-image" /><div className="connection-copy"><p className="eyebrow">{solution.category}</p><p>{solution.description}</p>{solution.group === "energia" && <p className="eligibility-note">É necessária triagem do consumo e análise de enquadramento. Disponibilidade, economia e condições dependem da avaliação; não há desconto automático.</p>}{solution.action.type === "external" ? <a className="button primary" href={solution.action.href} target="_blank" rel="noopener noreferrer">Acessar portal Conexão Aqua <ArrowUpRight size={20} /></a> : <WhatsAppLink message={solution.action.message} label={`Falar sobre ${solution.title} pelo WhatsApp`} />}</div></div></AccordionContent></AccordionItem>)}</Accordion>
        <p className="source-note">Imagens ilustrativas. Ofertas e benefícios dependem de disponibilidade, contrato e regras de cada solução. No licenciamento, não há garantia de renda ou resultado.</p>
        <div className="closing-cta"><div><p className="eyebrow">VAMOS CONVERSAR?</p><h3>Sua próxima conexão começa aqui.</h3><p>Clébio Freitas · Licenciado Autorizado</p></div><WhatsAppLink /></div>
      </section>
    </main>
    <footer id="contato" className="portal-footer"><div className="container footer-main"><div><Brand /><p>Portal independente de soluções iGreen.</p></div><div><strong>Clébio Freitas</strong><p>Licenciado Autorizado</p><a href={whatsAppUrl(whatsappMessages.geral)} target="_blank" rel="noopener noreferrer" className="footer-whatsapp"><MessageCircle size={20} />21 97017-0553 <ArrowUpRight size={18} /></a></div></div><div className="container footer-bottom"><span>© 2027 Clébio Freitas. Todos os direitos reservados.</span><span>Atendimento independente · Ecossistema iGreen Energy</span></div></footer>
  </div>;
}

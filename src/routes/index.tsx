import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Leaf,
  Menu,
  MessageCircle,
  Network,
  PlugZap,
  Plus,
  ShieldCheck,
  Smartphone,
  Sun,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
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
  head: () => ({
    meta: [
      { title: "iGreen Energy | Ecossistema de Soluções" },
      {
        name: "description",
        content:
          "Portal independente de soluções iGreen: energia, mobilidade elétrica, telefonia, água, proteção, benefícios e oportunidades.",
      },
      { property: "og:title", content: "iGreen Energy | Ecossistema de Soluções" },
      {
        property: "og:description",
        content: "Conheça as conexões iGreen e encontre a solução certa para você, sua casa ou sua empresa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hero.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: Index,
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

const categories: { id: GroupId; title: string; description: string }[] = [
  {
    id: "energia",
    title: "Energia",
    description: "Alternativas para economizar, gerar e armazenar energia em diferentes perfis de consumo.",
  },
  {
    id: "mobilidade",
    title: "Mobilidade",
    description: "Soluções para conectar você à mobilidade elétrica e à infraestrutura de recarga.",
  },
  {
    id: "conectividade",
    title: "Conectividade",
    description: "Telefonia e internet para você ficar sempre conectado no seu dia a dia.",
  },
  {
    id: "agua",
    title: "Água",
    description: "Tecnologia para ajudar a reduzir o consumo e melhorar o aproveitamento da água.",
  },
  {
    id: "protecao",
    title: "Proteção e benefícios",
    description: "Proteção veicular, saúde e vantagens para cuidar do que importa.",
  },
  {
    id: "expansao",
    title: "Expansão",
    description: "Conheça a oportunidade de atuar como licenciado e fazer parte do ecossistema iGreen.",
  },
];

const solutions: Solution[] = [
  {
    id: "conexao-green",
    group: "energia",
    title: "Conexão Green",
    category: "ENERGIA",
    description:
      "Economize na conta de energia sem investimento e sem burocracia. Uma solução para residências e pequenas empresas que querem pagar menos pela energia.",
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
    title: "Placas e Energia Solar",
    category: "GERAÇÃO SOLAR",
    description:
      "Escolha entre gerar sua própria energia com um projeto completo ou ter energia solar sem investimento inicial, com transferência do sistema ao final do contrato.",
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
    title: "Telefonia",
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
    title: "Seguro Auto",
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
  [
    "2021",
    "Origem em Minas Gerais",
    "Fundada por Thiago Alexander e Amanda Durante, em Minas Gerais, com o propósito de enriquecer vidas e impactar o mundo com sustentabilidade.",
  ],
  [
    "2023",
    "Marco histórico",
    "Aquisição de 50% da iGreen e investimentos em capacidade energética para apoiar a transição energética.",
  ],
  [
    "2024",
    "Expansão e Telecom",
    "Mais de 100 mil clientes em apenas dois anos e início da operação iGreen Telecom, unindo energia, tecnologia e conexão.",
  ],
  [
    "2025",
    "A maior do setor",
    "Mais de 450 mil clientes e a continuidade da expansão do ecossistema.",
  ],
  [
    "2026",
    "Reconhecimento e expansão",
    "A trajetória da CEO Amanda Durante é reconhecida pela Forbes. A iGreen inicia sua expansão internacional, amplia seu ecossistema com a Conexão Seguros e supera a marca de 1 milhão de clientes.",
  ],
] as const;

const officialStats = [
  ["+1M", "clientes conectados"],
  ["+45 mil", "licenciados ativos"],
  ["+1.000", "usinas solares em operação"],
  ["+R$ 150 mi", "de economia para associados"],
  ["3.000 m²", "de sede própria no Brasil"],
  ["+500", "colaboradores internos"],
] as const;

const resourceLinks = [
  ["Apresentação institucional", "https://igreenenergy.com.br/assets/docs/grupo-igreen-apresentacao.pdf?v=20261113"],
  ["iGreen News", "https://igreenenergy.com.br/#news"],
  ["Instagram para clientes", "https://www.instagram.com/igreen.energy/"],
  ["Instagram para licenciados", "https://www.instagram.com/igreen.academy/"],
  ["YouTube iGreen", "https://www.youtube.com/@IgreenEnergy"],
  ["iGreen Store", "https://igreenstore.com.br/"],
  ["Carreiras", "https://carreiras.igreenenergy.com.br/"],
  ["Atendimento ao cliente iGreen", "https://wa.me/5534997278247"],
  ["Política de Privacidade da iGreen", "https://igreenenergy.com.br/politica-de-privacidade"],
  ["Central de Privacidade da iGreen", "https://flowdpo.calazadoreto.com/privacy/igreen"],
  ["Contrato Telecom", "https://conteltelecom.com.br/termo-smp"],
] as const;

const nav = [
  ["Soluções", "solucoes"],
  ["Sobre a iGreen", "sobre"],
  ["Seja um licenciado", "expansao"],
  ["Contato", "contato"],
] as const;

function Brand() {
  return (
    <div className="brand-text">
      <img src={logo.url} alt="iGreen Energy" width={1080} height={298} className="brand-logo" />
      <small>ECOSSISTEMA DE SOLUÇÕES</small>
    </div>
  );
}

function SolutionCard({
  solution,
  number,
  ready,
  onDetails,
}: {
  solution: Solution;
  number: number;
  ready: boolean;
  onDetails: (solution: Solution) => void;
}) {
  const Icon = solution.icon;
  const isExternal = solution.action.type === "external";
  const href = solution.action.type === "external" ? solution.action.href : whatsAppUrl(solution.action.message);

  return (
    <article
      className={`solution-card ${solution.id === "expansao-igreen" ? "expansion-card" : ""}`}
      data-vertical={solution.id}
    >
      <div className="solution-image">
        <img
          src={solution.image}
          alt={`Imagem ilustrativa de ${solution.title}`}
          width={440}
          height={440}
          loading="lazy"
        />
        <span className="category">{solution.category}</span>
        <span className="card-number">{String(number).padStart(2, "0")}</span>
      </div>
      <div className="solution-content">
        <div className="solution-title">
          <Icon size={21} />
          <h3>{solution.title}</h3>
        </div>
        <p>{solution.description}</p>
        <div className="solution-actions">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link"
            aria-label={isExternal ? "Acessar portal Conexão Aqua" : `Falar sobre ${solution.title} pelo WhatsApp`}
          >
            {isExternal ? "Acessar portal Aqua" : "Falar no WhatsApp"}
            <ArrowUpRight size={19} />
          </a>
          {!isExternal && (
            <button
              type="button"
              className="card-details"
              disabled={!ready}
              onClick={() => onDetails(solution)}
              aria-label={`Ver detalhes de ${solution.title}`}
            >
              Como funciona
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<Solution | null>(null);

  useEffect(() => setReady(true), []);

  return (
    <div className="portal">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <header className="portal-header">
        <div className="container header-inner">
          <a href="#inicio" aria-label="iGreen Energy — início">
            <Brand />
          </a>
          <nav aria-label="Navegação principal" className="desktop-nav">
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <a className="button primary header-cta" href="#solucoes">
            Conheça as soluções <ArrowUpRight size={17} />
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            disabled={!ready}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav id="menu-mobile" aria-label="Navegação móvel" className="mobile-nav">
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
                <ArrowUpRight size={18} />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="conteudo">
        <section id="inicio" className="portal-hero container">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> O FUTURO É FEITO DE CONEXÕES
            </p>
            <h1>
              Um ecossistema de soluções para <span>transformar</span> o seu dia a dia.
            </h1>
            <p className="hero-description">
              Energia, telefonia, seguros, saúde, tecnologia e empreendedorismo: conheça o ecossistema iGreen e encontre a conexão certa para você.
            </p>
            <div className="hero-actions">
              <a href="#solucoes" className="button primary">
                Conheça nossas soluções <ArrowUpRight size={20} />
              </a>
              <a href="#expansao" className="button outline">
                Seja um licenciado <ArrowRight size={18} />
              </a>
            </div>
            <div className="representative">
              <div className="representative-avatar">
                <MessageCircle size={17} />
              </div>
              <div>
                <strong>Atendimento independente</strong>
                <span>Tire suas dúvidas e fale com nossa equipe</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <img
              src={hero.url}
              alt="Imagem ilustrativa de usina solar cercada por natureza"
              width={440}
              height={440}
              fetchPriority="high"
              className="hero-photo"
            />
            <div className="visual-top">
              <Leaf size={18} /> Tecnologia que conecta.
            </div>
            <div className="visual-bottom">
              <span className="visual-icon">
                <Zap size={24} />
              </span>
              <div>
                <small>UM NOVO OLHAR PARA O FUTURO</small>
                <strong>
                  Mais conexões.
                  <br />
                  Novas possibilidades.
                </strong>
              </div>
              <ArrowUpRight size={25} />
            </div>
            <span className="visual-plus">
              <Plus size={32} />
            </span>
          </div>
        </section>

        <div className="ecosystem-strip">
          <div className="container strip-inner">
            {["Energia", "Mobilidade", "Conectividade", "Água", "Proteção", "Oportunidades"].map((label) => (
              <span key={label}>
                <Plus size={15} />
                {label}
              </span>
            ))}
          </div>
        </div>

        <section id="solucoes" className="container section-space">
          <div className="section-heading">
            <div>
              <p className="eyebrow">NOSSAS SOLUÇÕES</p>
              <h2>
                Diferentes necessidades.
                <br />
                <span>Um só ecossistema.</span>
              </h2>
            </div>
            <p>
              Encontre a conexão certa para você,
              <br className="desktop-break" /> sua casa ou sua empresa.
            </p>
          </div>
          <nav className="category-nav" aria-label="Categorias de soluções">
            {categories.map((group) => (
              <a key={group.id} href={`#categoria-${group.id}`}>
                {group.title}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </nav>
          <div className="solution-groups">
            {categories.map((group) => {
              const items = solutions.filter((solution) => solution.group === group.id);
              return (
                <section
                  className="solution-group"
                  id={`categoria-${group.id}`}
                  key={group.id}
                  aria-label={`Soluções de ${group.title}`}
                >
                  <div className="solution-group-heading">
                    <div>
                      <p className="eyebrow">{group.title}</p>
                      <p>{group.description}</p>
                    </div>
                    <span>
                      {items.length} {items.length === 1 ? "solução" : "soluções"}
                    </span>
                  </div>
                  <div className={`solutions-grid ${items.length === 1 ? "single-solution" : ""}`}>
                    {items.map((solution) => (
                      <SolutionCard
                        key={solution.id}
                        solution={solution}
                        number={solutions.indexOf(solution) + 1}
                        ready={ready}
                        onDetails={setSelected}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
          <p className="image-disclaimer">
            Imagens ilustrativas. Benefícios, condições e percentuais podem variar conforme disponibilidade, contrato e regras de cada solução.
          </p>
        </section>

        <section id="sobre" className="about-section">
          <div className="container about-grid">
            <div>
              <p className="eyebrow">SOBRE A iGREEN</p>
              <h2>
                Uma empresa.
                <br />
                <span>Múltiplas conexões.</span>
              </h2>
            </div>
            <div>
              <p className="about-lead">
                A iGreen integra soluções sustentáveis, serviços e empreendedorismo para conectar pessoas, empresas e oportunidades.
              </p>
              <p>
                Fundada em 2021, em Minas Gerais, por Thiago Alexander e Amanda Durante, a empresa apresenta a sustentabilidade como parte de seu propósito. Seu ecossistema reúne energia solar, Mercado Livre de Energia, telefonia, seguros, mobilidade elétrica, economia de água, saúde e armazenamento de energia.
              </p>
              <p>
                A atuação é apoiada por uma rede de licenciados, que aproximam as soluções de pessoas e empresas e ajudam cada cliente a encontrar a conexão mais adequada.
              </p>
              <a
                href="https://igreenenergy.com.br/assets/docs/grupo-igreen-apresentacao.pdf?v=20261113"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Baixar apresentação institucional <ArrowUpRight size={18} />
              </a>
              <a
                href="https://youtu.be/88q9CjmxCOc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link institutional-video"
              >
                Assista ao vídeo institucional <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="container about-values">
            <span>
              <Leaf size={22} /> Sustentabilidade
            </span>
            <span>
              <Network size={22} /> Conexão
            </span>
            <span>
              <Zap size={22} /> Tecnologia
            </span>
          </div>
          <div className="container official-stats">
            {officialStats.map(([number, label]) => (
              <div key={label}>
                <strong>{number}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <p className="container source-note">
            Indicadores institucionais da iGreen, com referência no material fornecido em 29/12/2026. Não representam resultados desta operação independente.
          </p>
        </section>

        <section className="container section-space" aria-labelledby="trajectory-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TRAJETÓRIA iGREEN</p>
              <h2 id="trajectory-title">
                Uma jornada em <span>constante evolução.</span>
              </h2>
            </div>
          </div>
          <ol className="company-timeline">
            {milestones.map(([year, title, description]) => (
              <li key={year}>
                <span className="timeline-year">{year}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="company-highlights">
            <h3>Marcos e reconhecimentos</h3>
            <p>
              A trajetória institucional apresenta a chegada da iGreen Mobile aos Estados Unidos, a parceria entre Gusttavo Lima, BP Seguradora e iGreen, os lançamentos iGreen Mob e iGreen Aqua, e destaque na revista Exame com faturamento superior a R$ 1,4 bilhão.
            </p>
            <p>
              Também são apresentados o Prêmio Reclame Aqui 2026, Total Quality 2026, Reclame Aqui 2025, Selo RA1000 e a certificação Great Place To Work.
            </p>
            <p className="source-note">
              Dados e marcos da iGreen, não desta operação independente. Informações que estavam ilegíveis no material não foram incluídas.
            </p>
          </div>
        </section>

        <section className="app-section" aria-labelledby="app-title">
          <div className="container about-grid">
            <div>
              <p className="eyebrow">iGREEN NO SEU CELULAR</p>
              <h2 id="app-title">
                Suas conexões,
                <br />
                <span>no mesmo aplicativo.</span>
              </h2>
            </div>
            <div>
              <p className="about-lead">Sua conta, seus benefícios e sua saúde em um só app.</p>
              <p className="ecosystem-intro">
                No app iGreen Club, você acompanha contas de energia, telefonia e seguro, recebe cashback pelas indicações e tem descontos em mais de 30 mil marcas. Com o iGreen Pay, também paga contas, faz pagamentos e saca o saldo direto no app. E, com o Club+, tem médico no celular.
              </p>
              <div className="hero-actions">
                <a
                  href="https://apps.apple.com/br/app/igreen-club/id6444493340"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button outline"
                >
                  App Store <ArrowUpRight size={18} />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.embarcadero.iGreenConnect&hl=pt_BR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button outline"
                >
                  Google Play <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="expansao" className="container section-space">
          <div className="expansion-banner">
            <div>
              <p className="eyebrow">EXPANSÃO iGREEN</p>
              <h2>
                Seu próximo passo
                <br />
                pode ser uma <span>nova conexão.</span>
              </h2>
              <p>
                Conecte pessoas às soluções iGreen e conheça o modelo de licenciamento autorizado. A remuneração pelas conexões realizadas segue as regras do plano de negócio, sem garantia de ganhos.
              </p>
              <a
                href={whatsAppUrl(whatsappMessages.expansao)}
                target="_blank"
                rel="noopener noreferrer"
                className="button primary"
              >
                Quero conhecer a oportunidade <ArrowUpRight size={20} />
              </a>
            </div>
            <div className="expansion-art" aria-hidden="true">
              <Network size={130} strokeWidth={0.7} />
              <span>IDEIAS. PESSOAS. POSSIBILIDADES.</span>
            </div>
          </div>
        </section>

        <section className="container official-resources" aria-labelledby="resources-title">
          <p className="eyebrow">CANAIS iGREEN</p>
          <h2 id="resources-title">
            Continue conectado <span>à iGreen.</span>
          </h2>
          <p>Conteúdos, notícias, documentos e canais de relacionamento para você acompanhar a empresa e seus serviços.</p>
          <div className="resource-links">
            {resourceLinks.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
          <p className="source-note">Ofertas, benefícios e condições podem mudar. Confirme as informações antes de contratar.</p>
        </section>

        <section id="contato" className="container contact-section">
          <div>
            <p className="eyebrow">VAMOS NOS CONECTAR?</p>
            <h2>Encontre a sua próxima solução.</h2>
            <p>Converse com nossa equipe e descubra qual conexão faz sentido para você, sua casa ou sua empresa.</p>
          </div>
          <a
            href={whatsAppUrl(whatsappMessages.geral)}
            target="_blank"
            rel="noopener noreferrer"
            className="button primary"
          >
            Falar pelo WhatsApp <ArrowUpRight size={20} />
          </a>
        </section>
      </main>

      <footer className="portal-footer">
        <div className="container footer-grid">
          <div>
            <Brand />
            <p>
              Conectando você a soluções
              <br />e novas oportunidades.
            </p>
          </div>
          <div>
            <h3>Navegação</h3>
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Soluções</h3>
            {solutions.map((solution) => {
              const href = solution.action.type === "external" ? solution.action.href : whatsAppUrl(solution.action.message);
              return (
                <a key={solution.id} href={href} target="_blank" rel="noopener noreferrer">
                  {solution.title} ↗
                </a>
              );
            })}
          </div>
          <div>
            <h3>Atendimento</h3>
            <p>
              Portal independente de apresentação
              <br />
              de soluções e atendimento.
            </p>
            <a
              className="text-link"
              href={whatsAppUrl(whatsappMessages.geral)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Iniciar conversa <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Portal de soluções iGreen. Todos os direitos reservados.</span>
          <span>Portal independente de apresentação de soluções e atendimento.</span>
        </div>
      </footer>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="portal-dialog">
          <p className="eyebrow">DETALHES DA SOLUÇÃO</p>
          <DialogTitle>{selected?.title ?? "Solução iGreen"}</DialogTitle>
          <DialogDescription>{selected?.description ?? ""}</DialogDescription>
          {selected && (
            <div className="dialog-note">
              <strong>Como funciona</strong>
              <ul className="solution-details">
                {selected.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              {selected.action.type === "whatsapp" && (
                <a
                  href={whatsAppUrl(selected.action.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button primary dialog-cta"
                >
                  Falar sobre esta solução <ArrowUpRight size={18} />
                </a>
              )}
              <p>Confirme disponibilidade, condições e regras antes de contratar.</p>
            </div>
          )}
          <p className="dialog-footnote">O atendimento é realizado pelo WhatsApp, em uma nova janela.</p>
        </DialogContent>
      </Dialog>
    </div>
  );
}

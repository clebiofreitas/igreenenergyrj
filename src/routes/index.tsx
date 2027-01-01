import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  HeartPulse,
  Leaf,
  Menu,
  MessageCircle,
  Network,
  Play,
  Smartphone,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { whatsAppUrl, whatsappMessages } from "@/lib/contact";
import { connections } from "@/lib/solutions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "iGreen Energy | Ecossistema de Soluções" },
      {
        name: "description",
        content:
          "Conheça o ecossistema iGreen: energia, telefonia, proteção e mobilidade. Conheça as conexões e converse pelo WhatsApp.",
      },
      { property: "og:title", content: "iGreen Energy | Ecossistema de Soluções" },
      {
        property: "og:description",
        content: "Ecossistema de soluções que conecta pessoas. Portal independente de apresentação de soluções iGreen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  ["+45 mil", "licenciados ativos"],
  ["+R$ 150M", "economia para associados"],
  ["+1.000", "usinas solares em operação"],
  ["3.000 m²", "sede própria no Brasil"],
  ["+500", "colaboradores internos"],
] as const;
const nav = [
  ["A empresa", "sobre"],
  ["História", "historia"],
  ["Vantagens", "vantagens"],
  ["Soluções", "solucoes"],
] as const;
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.85 11.85 0 0012.05 0C5.47 0 .11 5.36.1 11.95c0 2.11.55 4.16 1.6 5.98L0 24l6.25-1.64a11.94 11.94 0 005.79 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.48-8.41zM12.05 21.82a9.88 9.88 0 01-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.89 9.89 0 01-1.51-5.26c0-5.47 4.45-9.92 9.93-9.92a9.85 9.85 0 017.02 2.91 9.86 9.86 0 012.9 7.03c0 5.47-4.45 9.92-9.98 9.85zm5.45-7.41c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.62.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.69.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35z" />
    </svg>
  );
}
function Brand() {
  return (
    <img
      src="/images/institucional/igreen-logo.png"
      alt="iGreen Energy"
      width={1080}
      height={298}
      className="brand-logo"
    />
  );
}
function WhatsAppLink({
  message = whatsappMessages.geral,
  children = "Falar no WhatsApp",
  label,
  className = "button primary",
}: {
  message?: string;
  children?: React.ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={whatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <WhatsAppIcon />
      {children}
      <ArrowUpRight size={20} aria-hidden="true" />
    </a>
  );
}
function VideoFacade({ title }: { title: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        className="hq-video"
        src="https://www.youtube-nocookie.com/embed/88q9CjmxCOc?autoplay=1&rel=0"
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      className="hq-video-facade"
      onClick={() => setPlaying(true)}
      aria-label={`Assistir ao vídeo: ${title}`}
    >
      <img
        src="/images/institucional/sede.webp"
        alt="Fachada da nova sede da iGreen Energy"
        width={640}
        height={480}
        loading="lazy"
        className="hq-video-poster"
      />
      <span className="hq-play" aria-hidden="true">
        <Play size={28} />
      </span>
      <span className="hq-video-label">Assistir ao vídeo de apresentação</span>
    </button>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="portal landing">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <header className="portal-header">
        <div className="container header-inner">
          <a href="#inicio" aria-label="iGreen Energy — início">
            <Brand />
          </a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <a
            className="header-contact"
            href={whatsAppUrl(whatsappMessages.geral)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} /> Vamos conversar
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
          <nav id="menu-mobile" className="mobile-nav" aria-label="Navegação móvel">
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
        <section id="inicio" className="hero-section" aria-labelledby="hero-title">
          <div className="container portal-hero">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="status-dot" /> PESSOAS. TECNOLOGIA. POSSIBILIDADES.
              </p>
              <h1 id="hero-title">
                Ecossistema de soluções que <span>conecta pessoas</span>
              </h1>
              <p className="hero-description">
                Energia, proteção, conectividade e benefícios reunidos em um ecossistema de soluções para o seu dia a
                dia.
              </p>
              <div className="hero-actions">
                <WhatsAppLink />
                <a className="hero-secondary" href="#solucoes">
                  Explorar soluções <ArrowRight size={20} />
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <img
                src="/images/institucional/energia.webp"
                alt="Imagem ilustrativa de usina solar cercada por natureza"
                width={440}
                height={440}
                fetchPriority="high"
                className="hero-photo"
              />
              <div className="visual-top">
                <Leaf size={22} /> Um futuro mais sustentável
              </div>
              <div className="visual-bottom">
                <span className="visual-icon">
                  <Zap size={28} />
                </span>
                <div>
                  <p>UM SÓ ECOSSISTEMA</p>
                  <strong>
                    Mais conexões.
                    <br />
                    Novas possibilidades.
                  </strong>
                </div>
              </div>
            </div>
          </div>
          <div className="container stats-panel" aria-label="Indicadores da iGreen">
            {stats.map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <p className="container source-note">
            Indicadores da iGreen divulgados no material institucional de dezembro de 2026; não são resultados deste
            licenciado.
          </p>
        </section>
        <section id="sobre" className="section-space company-section" aria-labelledby="company-title">
          <div className="container company-grid">
            <div>
              <p className="eyebrow">01 / QUEM É A iGREEN ENERGY</p>
              <h2 id="company-title">
                Diferentes soluções.
                <br />
                <span>Uma experiência conectada.</span>
              </h2>
              <p className="section-lead">
                A iGreen aproxima pessoas e empresas de soluções em energia, telefonia, mobilidade, proteção e
                benefícios.
              </p>
              <p>
                Fundada em Minas Gerais em 2021, a empresa combina sustentabilidade, tecnologia e uma rede de
                licenciados para ajudar cada cliente a encontrar a conexão adequada.
              </p>
              <a className="text-link" href="#solucoes">
                Conheça as conexões <ArrowRight size={20} />
              </a>
            </div>
            <div className="hq-media">
              <VideoFacade title="iGreen: Aqui o futuro já está acontecendo." />
              <p className="hq-caption">
                Nova sede da iGreen Energy, em um espaço próprio de 3.000 m², apresentada no vídeo institucional.
              </p>
            </div>
          </div>
        </section>
        <section id="historia" className="container section-space history-summary" aria-labelledby="history-title">
          <div>
            <p className="eyebrow">02 / HISTÓRIA DA EMPRESA</p>
            <h2 id="history-title">
              Uma história de
              <br />
              <span>evolução e conexão.</span>
            </h2>
            <p className="section-lead">
              A iGreen vem ampliando seu ecossistema de soluções, conectando energia, tecnologia, mobilidade, proteção e
              oportunidades em diferentes mercados.
            </p>
          </div>
          <div className="evolution-art" aria-hidden="true">
            <Network size={96} />
            <span>ENERGIA</span>
            <span>TECNOLOGIA</span>
            <span>POSSIBILIDADES</span>
          </div>
        </section>
        <section id="vantagens" className="section-space benefits-section" aria-labelledby="benefits-title">
          <div className="container">
            <p className="eyebrow">03 / POR QUE ESCOLHER</p>
            <h2 id="benefits-title">
              Mais praticidade.
              <br />
              <span>Escolhas com orientação.</span>
            </h2>
            <div className="benefits-grid">
              {[
                {
                  icon: Network,
                  title: "Soluções conectadas",
                  text: "Energia, telefonia e proteção em um ecossistema que acompanha diferentes necessidades.",
                },
                {
                  icon: Smartphone,
                  title: "Praticidade e benefícios",
                  text: "Um aplicativo para acompanhar serviços e acessar benefícios, conforme o seu plano.",
                },
                {
                  icon: MessageCircle,
                  title: "Atendimento próximo e orientação",
                  text: "Converse conosco e tire suas dúvidas antes de escolher uma conexão.",
                },
              ].map((item) => (
                <article className="benefit-card" key={item.title}>
                  <item.icon size={30} className="feature-icon" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="solucoes" className="container section-space" aria-labelledby="solutions-title">
          <p className="eyebrow">04 / NOSSAS SOLUÇÕES</p>
          <h2 id="solutions-title">
            Um ecossistema,
            <br />
            <span>múltiplas conexões para o seu dia a dia.</span>
          </h2>
          <p className="solutions-intro">
            Soluções que se complementam para trazer economia, praticidade e benefícios em diferentes momentos da sua
            vida.
          </p>
          <div className="solutions-grid">
            {connections.map((solution) => (
              <article className="solution-card" key={solution.id} aria-labelledby={`${solution.id}-title`}>
                <img
                  src={solution.image}
                  alt={`Símbolo 3D ilustrativo de ${solution.title}`}
                  width={900}
                  height={600}
                  loading="lazy"
                  className="solution-image"
                />
                <div className="solution-body">
                  <h3 id={`${solution.id}-title`}>{solution.title}</h3>
                  <p>{solution.description}</p>
                  {solution.note && <p className="solution-note">{solution.note}</p>}
                  <ul className="solution-benefits">
                    {solution.details.map((detail) => (
                      <li key={detail}>
                        <Check size={16} aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="solution-actions">
                    {solution.action ? (
                      <a
                        className="button primary"
                        href={solution.action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {solution.action.label}
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </a>
                    ) : (
                      <WhatsAppLink
                        message={whatsappMessages[solution.message]}
                        label={`Tenho interesse em ${solution.title}`}
                      >
                        TENHO INTERESSE
                      </WhatsAppLink>
                    )}
                    {solution.action && (
                      <WhatsAppLink
                        className="button solution-secondary"
                        message={whatsappMessages[solution.message]}
                        label={`Falar no WhatsApp sobre ${solution.title}`}
                      >
                        Falar no WhatsApp
                      </WhatsAppLink>
                    )}
                    {solution.portal && (
                      <a
                        className="text-link aqua-link"
                        href={solution.portal}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Acessar portal Conexão Aqua <ArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="source-note">
            Imagens conceituais ilustrativas, não representam modelos reais de equipamentos. Ofertas e benefícios
            dependem de disponibilidade, contrato e regras de cada solução. Energia exige triagem do consumo e análise
            de enquadramento; não há desconto automático.
          </p>
        </section>
        <section id="super-app" className="section-space super-app-section" aria-labelledby="app-title">
          <div className="container super-app-grid">
            <div
              className="app-concept"
              aria-label="Representação conceitual de smartphone, sem tela real do aplicativo"
            >
              <div className="phone-outline">
                <span className="phone-speaker" />
                <Smartphone size={54} />
                <strong>iGreen Club</strong>
                <span>Suas conexões em um só lugar</span>
                <div className="phone-symbols">
                  <Wallet />
                  <HeartPulse />
                  <Zap />
                </div>
                <small>Ilustração conceitual</small>
              </div>
              <span className="app-orbit app-orbit-one">
                <CreditCard /> Pagamentos
              </span>
              <span className="app-orbit app-orbit-two">
                <HeartPulse /> Telemedicina
              </span>
            </div>
            <div>
              <p className="eyebrow">05 / SUPER APP IGREEN</p>
              <h2 id="app-title">
                Sua conta, seus benefícios
                <br />
                <span>e sua saúde em um só app.</span>
              </h2>
              <p>
                No app iGreen Club você acompanha as contas de energia, telefonia e seguro, recebe cashback pelas
                indicações e tem descontos em mais de 30 mil marcas.
              </p>
              <p>Agora, com o iGreen Pay, também paga as contas, faz pagamentos e saca o saldo direto no app.</p>
              <p>E, com o Club+, tem médico no celular.</p>
              <p className="solution-note">
                O iGreen Club é gratuito para todos os clientes. O Club+ é a modalidade paga que inclui telemedicina,
                com planos a partir de R$ 19,90 por mês.
              </p>
              <div className="store-links">
                <WhatsAppLink />
              </div>
            </div>
          </div>
        </section>
        <section className="container section-space" aria-labelledby="closing-title">
          <div className="closing-cta">
            <div>
              <p className="eyebrow">VAMOS CONVERSAR?</p>
              <h2 id="closing-title">Sua próxima conexão começa aqui.</h2>
              <p>
                Descubra as soluções que podem fazer parte do seu dia a dia. Converse conosco e conheça as
                possibilidades.
              </p>
            </div>
            <WhatsAppLink />
          </div>
        </section>
      </main>
      <footer id="contato" className="portal-footer">
        <div className="container footer-main">
          <div>
            <Brand />
            <p>Página independente de apresentação de soluções iGreen. Não é o site corporativo oficial da empresa.</p>
          </div>
          <div>
            <p>Licenciado autorizado · Ecossistema iGreen Energy</p>
            <WhatsAppLink />
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2027. Todos os direitos reservados.</span>
          <span>Licenciado autorizado · Ecossistema iGreen Energy</span>
        </div>
      </footer>
    </div>
  );
}

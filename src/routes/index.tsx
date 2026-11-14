import { createFileRoute } from "@tanstack/react-router";
import { Zap, Sun, Smartphone, Shield, TrendingUp, Leaf, MessageCircle, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clébio Freitas | Licenciado iGreen Energy" },
      { name: "description", content: "Economize na conta de energia com Clébio Freitas, licenciado oficial iGreen Energy. Energia solar, telecom, seguros e empreendedorismo." },
      { property: "og:title", content: "Clébio Freitas | Licenciado iGreen Energy" },
      { property: "og:description", content: "Economia na conta de energia sem obras e sem investimento. Fale com Clébio Freitas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Sun, t: "Energia Solar", d: "Até 15% de desconto na conta de luz, sem obras e sem investimento." },
  { icon: Smartphone, t: "iGreen Telecom 5G", d: "Telefonia ultra veloz com benefícios exclusivos." },
  { icon: Shield, t: "Seguro Auto", d: "Zero burocracia, cobertura em todo o Brasil." },
  { icon: TrendingUp, t: "Mercado Livre", d: "Energia mais barata para empresas de médio e grande porte." },
  { icon: Zap, t: "Clube de Benefícios", d: "Descontos em centenas de parceiros pelo app." },
  { icon: Leaf, t: "Empreenda", d: "Torne-se licenciado e construa renda recorrente." },
];
const stats = [["+1 mi", "clientes conectados"], ["+100 mil", "licenciados"], ["+R$ 300 mi", "economizados"], ["Brasil", "cobertura nacional"]];
const steps = ["Envie sua conta de luz", "Análise gratuita em minutos", "Assine 100% digital", "Comece a economizar"];
const wa = "https://wa.me/?text=" + encodeURIComponent("Olá Clébio! Quero economizar na conta de energia com a iGreen.");

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="font-display text-xl font-bold">i<span className="text-primary">Green</span> <span className="text-sm font-normal text-muted-foreground">| Clébio Freitas</span></div>
          <a href={wa} className="btn-glow hidden sm:inline-flex">Fale comigo</a>
        </div>
      </header>

      <section className="relative grid-bg pt-36 pb-24">
        <div className="glow-orb" />
        <div className="relative mx-auto max-w-6xl px-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-xs font-medium text-primary"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />Licenciado Oficial iGreen Energy</span>
          <h1 className="font-display mt-6 text-4xl font-bold leading-tight sm:text-6xl">Energia limpa,<br /><span className="text-gradient">conta mais barata.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">Sou <strong className="text-foreground">Clébio Freitas</strong>, e conecto você ao maior ecossistema de soluções sustentáveis do Brasil. Sem obras, sem investimento, 100% digital.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={wa} className="btn-glow"><MessageCircle className="h-5 w-5" /> Quero economizar</a>
            <a href="#servicos" className="btn-outline">Conheça as soluções <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-12 md:grid-cols-4">
          {stats.map(([n, l]) => <div key={l} className="text-center"><div className="font-display text-3xl font-bold text-gradient">{n}</div><div className="mt-1 text-sm text-muted-foreground">{l}</div></div>)}
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-6xl px-5 py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Ecossistema</p>
        <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">Soluções que conectam pessoas e oportunidades</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: I, t, d }) => (
            <div key={t} className="tech-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary"><I className="h-6 w-6" /></div>
              <h3 className="font-display mt-5 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid-bg border-y border-border py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-center text-3xl font-bold sm:text-4xl">Como funciona</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {steps.map((s, i) => <div key={s} className="tech-card text-center"><div className="font-display text-5xl font-bold text-gradient">0{i + 1}</div><p className="mt-3 font-medium">{s}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <h2 className="font-display text-3xl font-bold sm:text-5xl">Pronto para <span className="text-gradient">economizar?</span></h2>
        <p className="mt-4 text-muted-foreground">Fale agora com Clébio Freitas e receba sua simulação gratuita.</p>
        <a href={wa} className="btn-glow mt-8"><MessageCircle className="h-5 w-5" /> Chamar no WhatsApp</a>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 Clébio Freitas · Licenciado independente iGreen Energy
      </footer>
    </div>
  );
}

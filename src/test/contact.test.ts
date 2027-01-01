import { describe, expect, it } from "vitest";
import { whatsAppUrl, whatsappMessages } from "@/lib/contact";
import { connections } from "@/lib/solutions";

const expected = {
  "livre": "Olá! Tenho interesse na Conexão Livre e gostaria de entender como minha empresa pode economizar no Mercado Livre de Energia.",
  "green": "Olá! Tenho interesse na Conexão Green. Gostaria de saber como funciona a economia na conta de energia.",
  "placas": "Olá! Tenho interesse na Conexão Placas e gostaria de conhecer as condições para instalar meu próprio sistema solar.",
  "solar": "Olá! Tenho interesse na Conexão Solar e gostaria de entender como funciona a contratação sem investimento inicial.",
  "telefonia": "Olá! Tenho interesse na Conexão Telecom e gostaria de conhecer os planos de telefonia e internet.",
  "seguro": "Olá! Tenho interesse na Conexão Seguros e gostaria de conhecer os planos e opções de proteção.",
  "expansao": "Olá! Tenho interesse em me tornar um licenciado e gostaria de conhecer melhor essa oportunidade.",
  "mob": "Olá! Tenho interesse na Conexão Mob e gostaria de saber mais sobre as soluções de mobilidade elétrica.",
  "aqua": "Olá! Tenho interesse na Conexão Aqua e gostaria de saber como funciona o equipamento para economia de água.",
  "club": "Olá! Tenho interesse no iGreen Club+ e gostaria de conhecer os planos e benefícios disponíveis.",
  "bess": "Olá! Tenho interesse na Conexão BESS e gostaria de entender como funciona o armazenamento de energia para empresas."
} as const;

const directLinks = {
  "seguro": "https://seguros.igreenenergy.com.br?t=NEq9bx3o7dGmk4xskF5aRYfMPFEvPKdIWoV5Cvnkk4-y_x5-PtM",
  "club": "https://club.igreenenergy.com.br/?ref=3a489c6a-1823-4c37-8331-ca034918b52f",
  "expansao": "https://expansao.igreenenergy.com.br/?id=146265&checkout=true&tipolicenca=CONNECT"
} as const;

function byMessage(message: string) {
  const solution = connections.find(item => item.message === message);
  if (!solution) throw new Error(`Conexão ausente: ${message}`);
  return solution;
}

describe("Atendimento das onze conexões", () => {
  for (const [key, message] of Object.entries(expected)) {
    it(`preserva número e mensagem fornecida para ${key}`, () => {
      const solution = byMessage(key);
      const url = new URL(whatsAppUrl(whatsappMessages[solution.message]));
      expect(url.origin).toBe("https://wa.me");
      expect(url.pathname).toBe("/5521970170553");
      expect(url.searchParams.get("text")).toBe(message);
    });
  }

  it("preserva o acesso independente à Aqua", () => {
    expect(byMessage("aqua").portal).toBe("https://wa-order-wizard.lovable.app");
  });

  for (const [key, href] of Object.entries(directLinks)) {
    it(`abre o link direto fornecido em ${key}`, () => {
      const action = byMessage(key).action;
      expect(action?.href).toBe(href);
      expect(action?.label.trim().length).toBeGreaterThan(0);
    });
  }

  it("remove o aviso de garantia de renda do cartão de licenciado", () => {
    const solution = byMessage("expansao");
    expect(solution.note).toBeUndefined();
    expect(solution.details.join(" ")).not.toMatch(/garantia de renda/);
  });

  it("troca a frase de região pelo chamado ao WhatsApp no cartão de licenciado", () => {
    const solution = byMessage("expansao");
    expect(solution.details).toContain("Chame agora no WhatsApp e fale com um licenciado.");
    expect(solution.details.join(" ")).not.toMatch(/da sua região/);
  });
});

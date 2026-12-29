import { describe, expect, it } from "vitest";

import { WHATSAPP_NUMBER, whatsAppUrl, whatsappMessages } from "@/lib/contact";

describe("Atendimento pelo WhatsApp", () => {
  it("abre o número comercial com a mensagem preservada na URL", () => {
    const url = new URL(whatsAppUrl(whatsappMessages.green));

    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe(`/${WHATSAPP_NUMBER}`);
    expect(url.searchParams.get("text")).toBe(whatsappMessages.green);
  });

  it("mantém as mensagens personalizadas das soluções", () => {
    expect(whatsappMessages).toMatchObject({
      green: "Olá! Gostaria de conhecer melhor a Conexão Green e entender como funciona.",
      livre: "Olá! Tenho interesse em conhecer a Conexão Livre.",
      placas: "Olá! Gostaria de receber informações sobre placas e energia solar.",
      mob: "Olá! Tenho interesse em conhecer a Conexão Mob e os eletropostos.",
      telefonia: "Olá! Gostaria de conhecer as soluções de telefonia.",
      seguro: "Olá! Gostaria de receber informações sobre Seguro Auto.",
      club: "Olá! Gostaria de conhecer os benefícios do iGreen Club+.",
      bess: "Olá! Gostaria de conhecer as soluções Conexão BESS.",
      expansao: "Olá! Tenho interesse em conhecer a oportunidade de expansão iGreen.",
    });
  });
});

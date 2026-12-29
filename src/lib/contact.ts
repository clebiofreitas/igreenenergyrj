export const WHATSAPP_NUMBER = "5521970170553";

export const whatsappMessages = {
  green: "Olá! Gostaria de conhecer melhor a Conexão Green e entender como funciona.",
  livre: "Olá! Tenho interesse em conhecer a Conexão Livre.",
  placas: "Olá! Gostaria de receber informações sobre placas e energia solar.",
  mob: "Olá! Tenho interesse em conhecer a Conexão Mob e os eletropostos.",
  telefonia: "Olá! Gostaria de conhecer as soluções de telefonia.",
  seguro: "Olá! Gostaria de receber informações sobre Seguro Auto.",
  club: "Olá! Gostaria de conhecer os benefícios do iGreen Club+.",
  bess: "Olá! Gostaria de conhecer as soluções Conexão BESS.",
  expansao: "Olá! Tenho interesse em conhecer a oportunidade de expansão iGreen.",
  geral: "Olá! Gostaria de conhecer as soluções do ecossistema iGreen.",
} as const;

export function whatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

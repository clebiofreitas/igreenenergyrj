export const WHATSAPP_NUMBER = "5521970170553";

export const whatsappMessages = {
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
  "bess": "Olá! Tenho interesse na Conexão BESS e gostaria de entender como funciona o armazenamento de energia para empresas.",
  "geral": "Olá! Gostaria de conhecer as soluções do ecossistema iGreen."
} as const;

export function whatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

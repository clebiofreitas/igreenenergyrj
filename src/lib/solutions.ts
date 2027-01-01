import { whatsappMessages } from "./contact";

export type PortalSolution = {
  id: string; title: string; description: string; details: string[]; image: string;
  message: keyof typeof whatsappMessages; energy: boolean; note?: string; portal?: string;
};

export const connections: PortalSolution[] = [
  {
    "id": "conexao-livre",
    "title": "Conexão Livre",
    "description": "Reduza os custos de energia da sua empresa sem investimento. A iGreen cuida da migração para o Mercado Livre de Energia de forma simples, ajudando sua empresa a economizar na conta de luz.",
    "details": [
      "Economia na conta de energia.",
      "Migração simples e segura.",
      "Sem investimento.",
      "Gestão feita pela iGreen."
    ],
    "image": "/images/conexoes/conexao-livre.webp",
    "message": "livre",
    "energy": true
  },
  {
    "id": "conexao-green",
    "title": "Conexão Green",
    "description": "Economize na sua conta de energia sem investimento e sem burocracia. Uma solução simples para residências e pequenas empresas que querem pagar menos pela energia.",
    "details": [
      "Sem investimento.",
      "Energia sustentável.",
      "Ganhe cashback por cada indicação válida.",
      "Desconto de até 20% todo mês."
    ],
    "image": "/images/conexoes/conexao-green.webp",
    "message": "green",
    "energy": true
  },
  {
    "id": "conexao-placas",
    "title": "Conexão Placas",
    "description": "Gere sua própria energia solar com segurança e eficiência. A iGreen cuida de todo o projeto, da instalação ao suporte, para você aproveitar os benefícios da energia solar.",
    "details": [
      "Atuação em todo o Brasil.",
      "Economia de até 90%.",
      "Instalação segura com garantia.",
      "Energia sustentável."
    ],
    "image": "/images/conexoes/conexao-placas.webp",
    "message": "placas",
    "energy": true
  },
  {
    "id": "conexao-solar",
    "title": "Conexão Solar",
    "description": "Tenha energia solar sem precisar fazer o investimento inicial. A iGreen instala os painéis, e você começa a economizar na conta de luz. Ao final do contrato, o sistema passa a ser seu.",
    "details": [
      "Atuação em todo o Brasil.",
      "Sem investimento inicial.",
      "Placa solar acessível.",
      "Energia sustentável."
    ],
    "image": "/images/conexoes/conexao-solar.webp",
    "message": "solar",
    "energy": true
  },
  {
    "id": "conexao-telecom",
    "title": "Conexão Telecom",
    "description": "Planos de telefonia justos e internet de alta velocidade para você ficar sempre conectado. Conte com a cobertura 5G para aproveitar mais conectividade no seu dia a dia.",
    "details": [
      "Sem fidelidade.",
      "Dados que acumulam.",
      "Cobertura 5G com internet de alta velocidade.",
      "Cashback por cada indicação válida."
    ],
    "image": "/images/conexoes/conexao-telecom.webp",
    "message": "telefonia",
    "energy": false,
    "note": "Um só chip com as redes das principais operadoras do país, que escolhe sozinho o melhor sinal. 25 GB, ligações e WhatsApp ilimitados, sem fidelidade, por R$ 99,90 por mês."
  },
  {
    "id": "conexao-seguros",
    "title": "Conexão Seguros",
    "description": "Segurança para você e seu carro contra os imprevistos do dia a dia. Tenha mais tranquilidade com uma solução simples e sem burocracia.",
    "details": [
      "Pagamento mensal.",
      "Planos flexíveis.",
      "Sem fidelidade.",
      "Cashback por cada indicação válida."
    ],
    "image": "/images/conexoes/conexao-seguros.webp",
    "message": "seguro",
    "energy": false
  },
  {
    "id": "conexao-expansao",
    "title": "Seja Um Licenciado",
    "description": "Empreenda com a iGreen, você pode se tornar um licenciado autorizado e ser remunerado pelas conexões realizadas.",
    "details": [
      "Empreenda com a iGreen.",
      "Torne-se um Licenciado Autorizado.",
      "Seja remunerado mensalmente pelas conexões realizadas.",
      "Fale com um Licenciado Autorizado da sua região."
    ],
    "image": "/images/conexoes/conexao-expansao.webp",
    "message": "expansao",
    "energy": false,
    "note": "Não há garantia de renda ou resultado. Consulte os critérios do plano de negócio."
  },
  {
    "id": "conexao-mob",
    "title": "Conexão Mob",
    "description": "A solução iGreen para mobilidade elétrica, conectando eletropostos e recargas em um único ecossistema.",
    "details": [
      "Eletropostos com opções de 7 kW, 40 kW e 80 kW.",
      "Aplicativo para localizar, iniciar e acompanhar recargas."
    ],
    "image": "/images/conexoes/conexao-mob.webp",
    "message": "mob",
    "energy": false
  },
  {
    "id": "conexao-aqua",
    "title": "Conexão Aqua",
    "description": "A solução iGreen para economia de água: o iGreen Aqua bloqueia o ar da tubulação e reduz em até 30% a conta de água.",
    "details": [
      "Bloqueador de ar com regulagem de pressão, instalado depois do hidrômetro (plug and play)."
    ],
    "image": "/images/conexoes/conexao-aqua.webp",
    "message": "aqua",
    "energy": false,
    "portal": "https://wa-order-wizard.lovable.app"
  },
  {
    "id": "conexao-club-plus",
    "title": "iGreen Club+",
    "description": "Médico no celular quando você precisar. O Club+ é o upgrade do iGreen Club, com telemedicina pelo app, por mensagem, áudio ou vídeo, sem fila e sem sair de casa.",
    "details": [
      "Planos a partir de R$ 19,90 por mês.",
      "Club+ Duo para duas pessoas e Club+ Total para a família (cônjuge e filhos).",
      "Descontos em mais de 30 mil marcas.",
      "O iGreen Club continua gratuito para todos os clientes."
    ],
    "image": "/images/conexoes/igreen-club-plus.webp",
    "message": "club",
    "energy": false,
    "note": "O iGreen Club é gratuito para todos os clientes. O Club+ é a modalidade paga, com telemedicina."
  },
  {
    "id": "conexao-bess",
    "title": "Conexão BESS",
    "description": "Energia guardada para a sua empresa usar quando mais precisa. As baterias carregam fora do horário de ponta e entram em ação quando a energia fica mais cara, além de proteger a operação quando a luz cai.",
    "details": [
      "Para empresas de média e alta tensão.",
      "Menos energia comprada no horário de ponta.",
      "Ajuda a controlar a demanda contratada.",
      "Backup em milissegundos para as cargas prioritárias.",
      "Análise técnica e proposta feitas pela iGreen."
    ],
    "image": "/images/conexoes/conexao-bess.webp",
    "message": "bess",
    "energy": true
  }
];

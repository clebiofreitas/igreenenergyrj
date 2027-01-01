# Publicação externa do portal iGreen

## O que já foi verificado
- `bun run build` concluiu com sucesso em 1 de janeiro de 2027.
- As onze imagens dos cartões estão em `public/images/conexoes/`, em WebP (900 × 600).
- A foto inicial e o logo original estão em `public/images/institucional/`.
- Todas as imagens usadas pela página têm caminhos públicos iniciados em `/images/`, sem dependência de URLs temporárias nem do proxy de mídia do Lovable.
- A saída `dist/client/images/` contém as onze imagens dos cartões.
- O smartphone do Super App é uma ilustração feita na própria página, não uma captura de tela real. Não exige arquivo de imagem nem inventa uma interface do aplicativo.
- Onze links de WhatsApp, acesso independente à Aqua e navegação foram exercitados no navegador. Os links de WhatsApp foram abertos com destino interceptado para não enviar mensagens; não foi testado envio real pelo aplicativo WhatsApp.

## O que ainda precisa ser decidido
A configuração atual gera uma aplicação TanStack Start, com arquivos de cliente e um servidor Cloudflare. Não é um pacote HTML estático que pode simplesmente ser copiado para `public_html`.

Antes de configurar a publicação na Hostinger, confirmar se a hospedagem aceita Node.js ou apenas arquivos estáticos. Para Node.js, será necessário gerar a saída de servidor adequada à hospedagem. Para `public_html`, será necessário preparar e testar uma saída estática completa, preservando a interação da página. Nenhuma configuração de hospedagem foi presumida ou substituída.

## GitHub e publicação
As alterações e arquivos de imagem devem estar no commit sincronizado pelo Lovable. A confirmação da sincronização exige verificar esse commit e a pasta `public/images` no GitHub. O commit local não comprova que a sincronização remota já terminou.

A conexão com a Hostinger, o comando de publicação e a verificação das imagens no endereço final ainda dependem da hospedagem escolhida e do acesso à conta. Não há confirmação de publicação desta versão na Hostinger.

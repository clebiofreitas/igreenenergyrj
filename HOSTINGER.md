# Publicação externa do portal iGreen

## O que já foi verificado
- A exportação estática foi gerada e testada em 1 de janeiro de 2027 em um servidor que serve somente arquivos: recarregamento, onze imagens, onze links de interesse, acesso Aqua e menu móvel passaram. Foram conferidas as grades de três, duas e uma coluna; os treze testes do projeto também passaram.
- `bun run build` concluiu com sucesso em 1 de janeiro de 2027.
- As onze imagens dos cartões estão em `public/images/conexoes/`, em WebP (900 × 600).
- A foto inicial e o logo original estão em `public/images/institucional/`.
- Todas as imagens usadas pela página têm caminhos públicos iniciados em `/images/`, sem dependência de URLs temporárias nem do proxy de mídia do Lovable.
- A saída `dist/client/images/` contém as onze imagens dos cartões.
- O smartphone do Super App é uma ilustração feita na própria página, não uma captura de tela real. Não exige arquivo de imagem nem inventa uma interface do aplicativo.
- Onze links de WhatsApp, acesso independente à Aqua e navegação foram exercitados no navegador. Os links de WhatsApp foram abertos com destino interceptado para não enviar mensagens; não foi testado envio real pelo aplicativo WhatsApp.

## Hospedagem confirmada: somente public_html
O responsável confirmou que a Hostinger aceita somente arquivos estáticos. A publicação padrão do Lovable permanece intacta. A exportação externa gera apenas a página inicial, com conteúdo HTML, estilos, JavaScript e imagens locais; não exige Node.js na Hostinger.

## Como gerar novamente
No projeto com as dependências instaladas, execute `bun run build:hostinger`. O comando usa uma cópia temporária do código e entrega os arquivos em `dist/hostinger/`, sem substituir a versão padrão de produção. A exportação precisa ser refeita após cada alteração do portal; não há sincronização automática com a hospedagem.

## Como enviar o pacote
1. Faça uma cópia de segurança dos arquivos atuais do domínio na Hostinger.
2. Abra o gerenciador de arquivos da hospedagem e a pasta `public_html` correspondente ao domínio escolhido.
3. Envie o ZIP do portal e extraia seu conteúdo nessa pasta. `index.html`, `assets/`, `images/` e `favicon.png` devem ficar diretamente em `public_html`, não dentro de uma subpasta adicional.
4. Se houver uma página inicial anterior (`index.php` ou outro `index.html`), guarde uma cópia e remova apenas a página antiga que impediria a abertura do novo portal. Não apague arquivos de outros sites ou serviços.
5. Abra o domínio em HTTPS e confira as onze imagens, os botões de interesse, o menu no celular e o acesso à Conexão Aqua.

O pacote é destinado à raiz do domínio. As imagens usam `/images/` e não devem ser instaladas em uma subpasta do endereço. As fontes são carregadas pelo Google Fonts; WhatsApp, lojas de aplicativos e o portal Aqua continuam sendo destinos externos. Nenhuma mensagem é enviada automaticamente.

## GitHub e publicação
As alterações e arquivos de imagem devem estar no commit sincronizado pelo Lovable. A confirmação da sincronização exige verificar esse commit e a pasta `public/images` no GitHub. O commit local não comprova que a sincronização remota já terminou.

A transferência dos arquivos e a verificação no endereço final dependem do acesso à conta Hostinger. Não há confirmação de publicação desta versão na Hostinger. O ZIP não inclui credenciais, código do servidor nem metadados Git.

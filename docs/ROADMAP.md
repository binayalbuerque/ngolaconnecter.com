# Roteiro de implementação

## Princípios técnicos

- Manter as páginas públicas leves e renderizadas no servidor para descoberta orgânica.
- Instalar como PWA; guardar em cache apenas páginas públicas já visitadas. Não guardar páginas autenticadas, administrativas, APIs ou URLs com parâmetros.
- Ao adicionar páginas personalizadas, mantê-las fora das rotas públicas em cache e enviar `Cache-Control: private, no-store`.
- Optimizar imagens enviadas para WebP/AVIF e gerar miniaturas no servidor. Vídeo deve carregar sob pedido, sem reprodução automática com som ou em alta resolução.
- Modelar utilizadores, perfis, publicações, projectos, anúncios/oportunidades, localizações e denúncias com relações extensíveis.
- Exigir verificação de e-mail ou telefone, limites de publicação, denúncias e fila de moderação antes de abrir publicação pública.

## Fase 1 — Fundação institucional e captação

- Apresentação da visão, novidades e conteúdos institucionais.
- Formulários de pré-registo para criadores, negócios locais e parceiros, com consentimento e armazenamento seguro no backend.
- PWA e cache offline limitados a páginas públicas.

## Fase 2 — Núcleo comunitário e directório

- Registo e autenticação verificada.
- Perfis pessoais, de criador, negócio e instituição.
- Directório por província, município e país da diáspora.
- Vitrine de projectos e catálogo pesquisável de negócios e serviços.

## Fase 3 — Interacção e parcerias

- Feed multimédia, eventos, recomendações verificadas e espaços de colaboração.
- Parcerias e patrocínios com processos transparentes.
- Moderação contínua, ferramentas de denúncia e métricas de confiança.

## Modelo de domínio inicial

- `users`: identidade, contactos verificados, estado e datas.
- `profiles`: tipo de perfil e informação pública, associado a um utilizador.
- `locations`: país, província e município; suportar localização de diáspora.
- `posts`: autor, texto, anexos, visibilidade e estado de moderação.
- `projects`: proprietário, descrição, categoria, localização e estado.
- `listings`: negócios, serviços e oportunidades, com localização e validade.
- `reports`: denunciante, conteúdo reportado, motivo, estado e decisão de moderação.

Definir chaves, índices, retenção e permissões quando o backend e a base de dados forem escolhidos. Não armazenar submissões de pré-registo nem recolher documentos sensíveis até existir política de privacidade, consentimento e controlo de acesso.

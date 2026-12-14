# NgolaConnecter

Plataforma comunitária para aproximar pessoas, talentos, projectos e oportunidades em Angola e na diáspora.

## Estrutura inicial

A aplicação usa Next.js App Router e está organizada para crescer a partir destas áreas:

- **Comunidade:** feed, membros e grupos.
- **Projectos e iniciativas:** explorar e preparar submissões.
- **Oportunidades:** negócios e serviços, colaborações e eventos.
- **Recursos:** novidades, perguntas frequentes e regras da comunidade.
- **Institucional:** quem somos, parcerias e contacto.

As páginas públicas já estão disponíveis nas rotas descritas no mapa do projecto. A página de submissão é, por enquanto, informativa: o envio de propostas requer uma API e um processo de moderação, que ainda não estão configurados.

## Desenvolvimento local

Requisitos: Node.js 20.9+ e pnpm.

```bash
pnpm install
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000).

Para validar a aplicação antes de publicar:

```bash
pnpm build
```

## Publicação

O projecto está preparado para deployment na Vercel. Ligue o repositório, publique a aplicação e configure `ngolaconnecter.com` como domínio no painel do provedor. A configuração DNS e os serviços de backend devem ser adicionados quando forem definidos.

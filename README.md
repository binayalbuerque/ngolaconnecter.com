# NgolaConnecter

Plataforma comunitária para aproximar pessoas, talentos, projectos e oportunidades em Angola e na diáspora.

## Estrutura inicial

A aplicação usa Next.js App Router e está organizada para crescer a partir destas áreas:

- **Comunidade:** feed, membros e grupos.
- **Projectos e iniciativas:** explorar e preparar submissões.
- **Oportunidades:** negócios e serviços, colaborações e eventos.
- **Recursos:** novidades, perguntas frequentes e regras da comunidade.
- **Institucional:** quem somos, parcerias e contacto.

As páginas públicas já estão disponíveis nas rotas descritas no mapa do projecto. O envio de propostas, autenticação e publicação de conteúdo ainda requerem backend e moderação.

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

## Configuração e publicação

Copie `.env.example` para `.env.local` apenas para desenvolvimento e consulte `docs/DEPLOYMENT.md` para a sequência de implantação.

O domínio deve ser configurado no provedor de alojamento após o primeiro deployment. DNS e HTTPS não devem ser configurados antes de o servidor existir; secrets e credenciais devem permanecer no painel do provedor.

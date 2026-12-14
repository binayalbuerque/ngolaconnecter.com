# Plano de implantação

## Ordem recomendada

1. Criar a aplicação Next.js num provedor gerido.
2. Criar PostgreSQL para utilizadores, perfis, publicações, grupos e eventos.
3. Criar Redis ou Upstash para sessões, cache e filas.
4. Configurar as variáveis de `.env.example` no provedor.
5. Fazer o primeiro deployment a partir da rama `main`.
6. Configurar `ngolaconnecter.com` e `www.ngolaconnecter.com` no provedor.
7. Aguardar a emissão de HTTPS e validar todas as rotas públicas.
8. Só depois activar autenticação, envio de dados e moderação.

## DNS

Usar o CNAME ou os nameservers fornecidos pelo provedor. Não misturar nameservers da eGate com records externos sem confirmar a delegação do domínio.

## Mínimo antes do lançamento

- HTTPS obrigatório.
- Secrets nunca versionados no repositório.
- Base de dados com backups automáticos.
- Proteção contra spam e abuso.
- Política de privacidade, regras da comunidade e canal de denúncia.
- Monitorização de erros e disponibilidade.

## Validação

A aplicação deve responder às rotas públicas com HTTP 200 após o deployment. O build de produção deve ser executado antes de qualquer publicação:

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

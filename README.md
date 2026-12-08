# VEXORA AI — MVP

Primeira versão da interface da plataforma VEXORA AI, construída com Next.js, React, TypeScript e CSS responsivo.

## Requisitos
- Node.js 18.17 ou superior
- npm

## Executar localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000.

## Build de produção
```bash
npm run build
npm start
```

## O que está implementado
- Dashboard responsivo.
- Navegação entre visão geral, criação de vídeo, criação de imagem, criador de anúncios, galeria e planos.
- Upload local de imagem para pré-visualização (o arquivo não é enviado a um servidor).
- Demonstração local do fluxo de geração e débito de créditos.
- Galeria de projetos demonstrativos.
- Layout mobile e desktop.

## Importante: recursos ainda demonstrativos
Esta entrega não gera imagens ou vídeos reais e não realiza cobranças. O fluxo de criação simula o processamento no navegador. Os créditos são estado local e são reiniciados ao recarregar a página.

Antes de lançar comercialmente, implementar:
1. Supabase Auth, PostgreSQL, Storage e políticas RLS.
2. Backend seguro para reservar, confirmar e estornar créditos.
3. Provedor de geração de imagem e provedor de geração de vídeo por API.
4. Fila de tarefas e webhooks/polling para acompanhar gerações.
5. Mercado Pago com webhooks verificados e idempotência.
6. Painel administrativo com controle de permissões.
7. Termos, política de privacidade, LGPD, moderação e controles de consentimento.

## Variáveis de ambiente
Copie `.env.example` para `.env.local` e configure as credenciais quando os serviços forem integrados.
Nunca coloque chaves secretas em variáveis `NEXT_PUBLIC_*` ou no código do navegador.

## Estrutura
```text
vexora-ai/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

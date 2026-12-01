# Site profissional — Pedro Gomes

Site em React/Vite com página principal (`index.html`) e link da bio (`bio.html`).

## Executar

```powershell
npm install
npm run dev
```

Abra `http://127.0.0.1:5173/` e `http://127.0.0.1:5173/bio.html`.

Para gerar a versão de produção:

```powershell
npm run build
```

## Dados pendentes

Preencha `src/config.js` com WhatsApp, e-mail, GitHub, LinkedIn, Instagram e caminho da foto quando estiverem disponíveis. O número do WhatsApp deve incluir código do país e DDD. Sem esses dados, o site não cria links fictícios: a página de contato permite preparar e copiar uma mensagem; a bio marca os canais ausentes como indisponíveis.

Os três fluxos na seção “Demonstrações conceituais” são fictícios e estão identificados como exemplos. Não há cases, métricas ou depoimentos inventados.

O ícone da marca está em `public/brand-mark.svg`. Os ícones de interface vêm de `lucide-react`; as marcas das ferramentas vêm de `simple-icons`. A animação da hero usa GSAP. O formulário não envia dados para um servidor.

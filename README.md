# 🔮 Sistema de Astrologia (React + TypeScript)

Aplicação web feita em **React + TypeScript** para calcular rapidamente informações astrológicas a partir de dados de nascimento (data, hora e cidade), como:

- **Signo solar**
- **Ascendente**
- **Descendente**
- (opcional) exibição de infos extras do mapa, dependendo do que você implementou

> Foco em UX simples: poucos passos, sugestões de cidades (autocomplete) e visual dark/místico.

---

## 🧩 Funcionalidades

- Formulário de nascimento:
  - Data de nascimento
  - Hora de nascimento
  - Cidade (com **autocomplete** e seleção)
- Base local de cidades (ou busca em lista) com metadados (ex.: estado, país, timezone/coords)
- Cálculo e exibição do resultado em tela
- Validações básicas (campos obrigatórios, hora válida etc.)
- UI responsiva (mobile-first)

---

## 🛠️ Stack

- **React**
- **TypeScript**
- **Tailwind CSS**
- **lucide-react**
- **shadcn/ui**

---

## 🚀 Como rodar localmente

### Pré-requisitos
- Node.js (recomendado: 18+)
- npm / pnpm / yarn

### Instalação
```bash
# clone
git clone <URL_DO_REPO>
cd <PASTA_DO_PROJETO>

# instalar deps
npm install

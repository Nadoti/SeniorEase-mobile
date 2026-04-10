# SeniorEase Mobile 💙

SeniorEase é um aplicativo mobile focado em acessibilidade para o público sênior, construído com **React Native** e **Expo**. O design system e a interface foram arquitetados seguindo a metodologia **Feature-Sliced Design (FSD)**, garantindo manutenibilidade e escalabilidade.

## 📱 Principais Funcionalidades

- **Acessibilidade Nativa:** Layout responsivo focado em escalas de fontes dinâmicas, alvos de toque estendidos (48dp+) e contraste aprimorado.
- **Filtros de Cor Visuais:** Modos de simulação para daltonismo (Protanopia, Deuteranopia, Tritanopia) e Acromatopsia.
- **Gerenciador de Tarefas e Lembretes:** Criação de afazeres diários e médicos com histórico motivacional.
- **Feedback Multimodal:** Uso constante do Haptic Feedback (vibrações) para retorno de ações.
- **Arquitetura FSD:** Divisão clara entre `app` (rotas) e `src` (shared, entities, features, core).

---

## 🛠️ Pré-requisitos

Certifique-se de que sua máquina possui as seguintes ferramentas instaladas:
- [Node.js](https://nodejs.org/) (Versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Aplicativo **Expo Go** instalado no seu dispositivo físico (iOS ou Android), celular ou **Emulador** configurado.

---

## 🚀 Como Inicializar o Projeto Localmente

1. **Instale as dependências do projeto:**
   Na raiz do projeto, abra seu terminal e execute:
   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento do Expo:**
   Após a instalação ser concluída com sucesso, execute:
   ```bash
   npx expo start
   ```
   *(Caso encontre algum erro de cache antigo, inicie usando `npx expo start -c`)*

3. **Abra o aplicativo:**
   - **Dispositivo Físico:** Abra o aplicativo de Câmera (iOS) ou o Expo Go (Android) e escaneie o **QR Code** gerado no terminal.
   - **Emulador iOS:** Pressione a tecla `i` no terminal rodando para abrir no simulador do Xcode.
   - **Emulador Android:** Pressione a tecla `a` no terminal rodando para abrir no emulador do Android Studio.

---

## 🧪 Como Rodar os Testes

O projeto vem configurado com **Jest** e **React Native Testing Library**, protegendo toda a lógica de negócios central (`hooks` como `useTasks` e `useReminders`) e os componentes do Micro-Design System (`Text`, `Button`, `RadioCard`).

Para executar a validação da suíte de testes:
```bash
npm test
```

## 📂 Estrutura de Pastas (FSD)

- `app/` -> Onde o **Expo Router** trabalha. Ficam as páginas base e navegação por abas.
- `src/` -> As regras do App em modelo FSD.
  - `core/` -> Provedores globais (Tema, Auth, Acessibilidade) e tokens de CSS.
  - `entities/` -> Tipos e definições de domínio de dados.
  - `features/` -> Lógica e formulários (Regras de negócio de Tarefas e Lembretes).
  - `shared/` -> Design System base (UI isolada) e Libs estruturais (Testes, Haptics).

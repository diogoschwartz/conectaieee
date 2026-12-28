<div align="center">
  <img src="public/assets/LogoRamoIEEE.png" alt="Conecta IEEE - Logo" height="150" />
</div>

# Conecta IEEE

Bem-vindo ao repositório do **Conecta IEEE**, a plataforma oficial de gestão integrada para o **Ramo Estudantil IEEE UnB**.

## Como contribuir

Qualquer pessoa pode contribuir com o Conecta IEEE. Consulte o [guia de contribuição em português](CONTRIBUTING.md) ou o [guia em inglês](CONTRIBUTING.en.md).

## 📖 História e Motivação

Desenvolvido por [**Diogo Schwartz**](https://www.linkedin.com/in/diogo-godinho-schwartz/) após ser eleito presidente do Ramo IEEE UnB, o sistema nasceu ao observar a necessidade latente de **INTEGRAR os 15 capítulos existentes** na Universidade de Brasília. O ConectaIEEE, como o próprio nome diz, foi feito para possibilitar uma visão ampla para os gestores do Ramo e, assim, permitir e viabilizar parcerias internas de forma muito mais eficiente entre capítulos.

## 🎯 Objetivo do Projeto

O **Conecta IEEE** foi idealizado para centralizar e potencializar as atividades do Ramo Estudantil e seus Capítulos Técnicos. A plataforma atua como uma ferramenta "tudo-em-um" para gestão de pessoas, projetos, tarefas, eventos e saúde financeira da organização.

Nosso principal objetivo é eliminar a fragmentação de ferramentas e focar nas atividades de projeto de forma colaborativa, oferecendo dados cruzados e organizados para toda a liderança.

## ✨ Principais Funcionalidades

- 🚀 **Projetos e Tarefas Compartilhadas (Modelo Ágil):** Os projetos são estruturados de forma a poderem ser de múltiplos capítulos, com tarefas compartilhadas e deadlines unificadas. Baseado no modelo **SCRUM**, o sistema facilita e se beneficia de rotinas quinzenais de encontros das equipes, focando na visualização unificada de tarefas presentes e futuras de um projeto.
- 📂 **Repositório Centralizado de Recursos:** Servindo como repositório para cada etapa do projeto, o ConectaIEEE possui diversos campos editáveis e hyperlinks que podem ser adicionados em "Recursos" de cada projeto/tarefa, permitindo um fácil acesso a links dos arquivos base salvos no Drive da equipe.
- 👥 **Banco de Talentos e Segmentos de Usuários:** Contém o currículo focado de toda a equipe, permitindo encontrar possíveis palestrantes e interessados em novos projetos em suas áreas específicas. Todo esse sistema é separado em segmentos de usuários bem definidos: **Admin, Chair, Gerente e Membro**.
- 📢 **Mural de Classificados:** Um espaço dinâmico onde capítulos e times podem solicitar ajuda de outros para tarefas em que não dominem, ou então sugerir uma ideia a ser feita em parceria.
- 📅 **Eventos, Gestão e Relatórios:** Possui funções de **Report Semi-Automatizado para o vTools** oficial, ferramenta de Ata Inteligente (Minutier) e área dedicada para a gestão financeira do Ramo.

## 💡 Arquitetura e Estratégia de Custos (Vercel + Supabase)

Para economizar espaço e permitir que esse projeto seja leve e rode **gratuitamente** na stack Vercel + Supabase, toda a parte de gestão pesada de arquivos deve ser feita externamente, utilizando o Google Drive (por exemplo, como vários ramos já fazem nativamente). O grande trunfo do ConectaIEEE é **organizar os links dentro da plataforma**, focando em facilitar a execução de cada tarefa sem hospedar arquivos brutos em nosso banco.

> **Dica sobre Imagens:** Para as imagens de perfil, recomenda-se pegar e colar a URL da foto vinda do LinkedIn ou de outra plataforma, poupando armazenamento no servidor.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** [React 18](https://reactjs.org/), [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS 4](https://tailwindcss.com/) e [React Router DOM](https://reactrouter.com/).
- **Backend & Banco de Dados:** [Supabase](https://supabase.com/) (PostgreSQL, Auth, Storage e Realtime).
- **Adicionais:** Notificações Push via Firebase Cloud Messaging (FCM) e suporte integral PWA (Progressive Web App).
- **Desenvolvimento e IA (Antigravity):** O desenvolvimento arquitetural e o código do ConectaIEEE foram impulsionados e co-pilotados pela IA **Antigravity**. Esse poder de automação permitiu um avanço absurdo na construção, transformando algumas "noites viradas" na entrega de um **MVP robusto e funcional em menos de 3 dias**.

## 🚀 Módulos do Sistema e Deploy

O ecossistema **Conecta IEEE** não se resume apenas à plataforma matriz que você está visualizando agora. Ele é composto por **três aplicações independentes**, e para um funcionamento completo todas devem ser conectadas ao mesmo banco de dados:
1. **Conecta IEEE (Main Hub):** A plataforma principal de gestão (este repositório).
2. **Minutier (Ata Inteligente):** Módulo externo para geração rápida e arquivamento nativo de atas de reunião. Código-fonte disponível em: **[Repositório do Minutier](https://github.com/diogoschwartz/minutier.conectaieee)**.
3. **IEEE Forms:** Módulo de formulários que atua como "porta de entrada" oficial para o cadastro de novos membros. Código-fonte disponível em: **[Repositório do IEEE Forms](https://github.com/diogoschwartz/ieee-ramounb-forms)**.

### Hospedando Gratuitamente na Vercel (Setup)

Para colocar o ecossistema inteiro em produção com os custos da Vercel no tier grátis (Hobby):
1. Faça o Fork ou os clones dos **três repositórios distintos** listados acima para o seu próprio perfil no GitHub.
2. Crie **três projetos diferentes** no dashboard da Vercel, vinculando cada um ao seu respectivo repositório.
3. Nas variáveis de ambiente de **todos os três projetos** (`Settings > Environment Variables`), adicione exatamente as mesmas chaves do seu projeto Supabase (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`), garantindo que os três serviços leiam e gravem na mesma base central de dados.

### Banco de Dados (Supabase) e RLS

Toda a infraestrutura de dados roda num projeto [Supabase](https://supabase.com). Após criar o banco e as tabelas provindas do arquivo `db_schema.sql`, é **crucial** aplicar a segurança **RLS (Row Level Security)**.

Sem o RLS habilitado (banco completamente público), qualquer alteração na API poderia expor dados de membros para toda a rede. Certifique-se de executar as políticas listadas no arquivo `rbac_policies.sql`, o que garantirá que:
- Apenas Administradores possam ver CPFs ou registros sensíveis em massa.
- Membros normais tenham acesso apenas aos arquivos públicos ou relacionados às suas credenciais.
- Alterações em dados dependam de Roles específicas (`admin`, `chair`, `manager`, `member`).

### Notificações Push (Google Firebase)

O Conecta IEEE consegue enviar notificações para os usuários (via Web Push) através do Firebase. Para habilitar isso no seu próprio deploy (Vercel ou rede local):
1. **Configuração Base:** O modelo do objeto de acesso fica fixo no arquivo `lib/firebase_constants.ts`. Altere os valores desse arquivo substituindo pelas _keys_ geradas no Dashboard do seu próprio projeto Firebase.
2. **VAPID Key:** Ainda no painel do Firebase (Configurações de Projeto -> Cloud Messaging -> Web configuration), gere ou pegue seu par de chaves (_Web Push certificates_). Insira a chave **pública** obrigatoriamente numa variável de ambiente chamada `VITE_FIREBASE_VAPID_KEY` (tanto no dash da Vercel quanto no seu `.env` local). Ela é quem pede ativamente a autorização nos navegadores e registra o dispositivo de um Ramo.

### Executando o Hub Principal Localmente

Se quiser codar e rodar o projeto matriz (`conecta-ieee`) localmente na sua máquina (usando [Node.js](https://nodejs.org/) 18+):

1. Instale as dependências executando `npm install`.
2. Configure as variáveis `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` e a `VITE_FIREBASE_VAPID_KEY` no seu novo arquivo `.env`.
3. Inicie o servidor local executando:
   ```bash
   npm run dev
   ```

*(Acesse localmente através de `http://localhost:3000/#/login`)*

> **Usuários de Teste (Seed):** Caso você tenha rodado o script `db_seed.sql` no seu projeto Supabase, o banco já possuirá dados fictícios (Capítulos, Projetos, etc.) e 4 perfis de teste evidenciando os níveis de acesso (RBAC). Para logar, **a senha de cada um é rigorosamente igual ao próprio e-mail**:
> - `admin@teste.com` (Visão Global / Admin)
> - `ras@teste.com` (Visão de Chair / Presidente do Capítulo)
> - `pm@teste.com` (Visão de Manager / Diretor de Projetos)
> - `membro@teste.com` (Visão restrita de Membro comum)

---

## 📄 Licença e Uso

Este projeto pode e é de livre acesso para que outros Ramos Estudantis do IEEE no Brasil e no mundo o utilizem e adaptem para suas próprias realidades! O código é disponibilizado sob a **Licença MIT**, portanto, você é livre para usar, modificar e distribuir, bastando apenas manter a atribuição correta ao projeto original.

## 🤝 Contato e Suporte

Se você for de outro Ramo IEEE e quiser implementar o **ConectaIEEE**, tiver dúvidas sobre o banco de dados (Supabase) ou quiser conversar sobre a arquitetura do projeto, **estou totalmente à disposição!**

Sinta-se à vontade para entrar em contato diretamente comigo através do meu **[LinkedIn](https://www.linkedin.com/in/diogo-godinho-schwartz/)**.

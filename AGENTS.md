# Regras do projeto

Estas regras valem para todos os integrantes e para qualquer agente de IA que edite este repositório.

## Divisão de trabalho

A fonte oficial é [`docs/divisao-de-trabalho.md`](docs/divisao-de-trabalho.md). Responsabilidades, branches e estrutura de pastas seguem esse documento. Se outro arquivo, como o README, disser algo diferente, vale o documento.

| Integrante     | Área                                    | Branch                        | Pastas                                    |
|----------------|-----------------------------------------|-------------------------------|-------------------------------------------|
| Anderson       | Arquitetura e infraestrutura            | `feature/estrutura`           | `components/`, `layouts/`, `App.jsx`, `main.jsx`, `index.css` |
| Nathan         | Página inicial e institucional          | `feature/institucional`       | `pages/home/`, `pages/about/`             |
| Pedro Berçam   | Catálogo de serviços                    | `feature/servicos`            | `pages/services/`                         |
| Pedro Henrique | Sistema de agendamento                  | `feature/agendamento`         | `pages/booking/`                          |
| Robson         | Localização, contato e presença digital | `feature/localizacao-contato` | `pages/location/`, `pages/contact/`       |

## Arquitetura

Siga a estrutura de pastas definida na divisão de trabalho:

    src/
    ├── assets/       # Todos
    ├── components/   # Anderson
    ├── layouts/      # Anderson
    ├── pages/
    │   ├── home/       # Nathan
    │   ├── about/      # Nathan
    │   ├── services/   # Pedro Berçam
    │   ├── booking/    # Pedro Henrique
    │   ├── location/   # Robson
    │   └── contact/    # Robson
    ├── utils/        # Todos
    ├── App.jsx       # Anderson
    ├── main.jsx      # Anderson
    └── index.css     # Anderson

- Cada seção que aparece no site fica em uma subpasta de `pages/`, com os componentes e os dados dela.
- Cada integrante edita apenas as pastas da sua área.
- Componentes usados em mais de uma seção ficam em `components/`. Funções auxiliares compartilhadas ficam em `utils/`.
- Avise o grupo antes de editar arquivos compartilhados, como `App.jsx`, `main.jsx` e `index.css`.
- Use as cores e fontes do tema em `index.css`, como `bg-imperial-surface`, `text-imperial-gold` e `font-display`. Não use cores fixas no código.

## Convenção de nomes

Pastas, arquivos e branches usam **kebab-case**: tudo minúsculo, com as palavras separadas por hífen.

| Certo                 | Errado                                    |
|-----------------------|-------------------------------------------|
| `service-card.jsx`    | `ServiceCard.jsx`, `serviceCard.jsx`      |
| `services-data.js`    | `servicesData.js`, `services_data.js`     |
| `feature/agendamento` | `Feature/Agendamento`, `feature_agendamento` |

Exceções:

- Dentro do código, componentes React continuam em PascalCase (`ServiceCard`), porque o JSX exige isso. Funções e variáveis usam camelCase (`selectedService`).
- Arquivos cujo nome é definido por ferramentas ou por convenção mantêm o nome padrão, como `README.md`, `AGENTS.md`, `App.jsx`, `main.jsx` e `package.json`.

## Commits

- Faça um commit por assunto. Não misture mudanças de assuntos diferentes no mesmo commit.
- Escreva a mensagem toda em minúsculas, no formato `tipo: descrição`. Exemplo: `feat: adiciona validação de horário no agendamento`.
- Tipos aceitos: `feat`, `fix`, `docs`, `style`, `refactor`, `test` e `chore`.
- Nunca adicione coautoria de IA. Não inclua linhas como `Co-Authored-By` de Claude, ChatGPT, Copilot ou outra IA, nem textos como "Generated with".

## Fluxo de trabalho

- Crie sua branch a partir da `master` atualizada e trabalhe apenas nela.
- Não faça commit direto na `master`. Integre por pull request revisado pela equipe.
- Antes de abrir o pull request, rode `npm run lint` e `npm run build` e confira a seção no celular e no desktop.

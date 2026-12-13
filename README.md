# Imperial Detail

Site da Imperial Detail, desenvolvido no IFMG Campus Ibirité.

## Rodar o projeto

Com Node.js 24, execute na raiz do repositório.

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite no terminal.

## Regras do projeto

- A divisão de trabalho oficial está em [`docs/divisao-de-trabalho.md`](docs/divisao-de-trabalho.md). Responsabilidades, branches e estrutura de pastas seguem esse documento.
- As regras de arquitetura, nomes, commits e fluxo de trabalho estão em [`AGENTS.md`](AGENTS.md). Leia antes de começar.

## Divisão do trabalho

| Integrante     | Área                                    | Branch                        | Pastas em `src/`                          |
|----------------|-----------------------------------------|-------------------------------|-------------------------------------------|
| Anderson       | Arquitetura e infraestrutura            | `feature/estrutura`           | `components/`, `layouts/`, `App.jsx`, `main.jsx`, `index.css` |
| Nathan         | Página inicial e institucional          | `feature/institucional`       | `pages/home/`, `pages/about/`             |
| Pedro Berçam   | Catálogo de serviços                    | `feature/servicos`            | `pages/services/`                         |
| Pedro Henrique | Sistema de agendamento                  | `feature/agendamento`         | `pages/booking/`                          |
| Robson         | Localização, contato e presença digital | `feature/localizacao-contato` | `pages/location/`, `pages/contact/`       |

As tarefas e os arquivos de cada integrante e o checklist de entrega estão na [divisão de trabalho](docs/divisao-de-trabalho.md).

## Onde editar

A página é montada em [`home-page.jsx`](src/pages/home/home-page.jsx). Cada seção que aparece no site tem sua pasta em [`src/pages/`](src/pages/), conforme a tabela acima. O cabeçalho e o rodapé ficam em [`src/layouts/`](src/layouts/).

Arquivos e pastas usam kebab-case, como `service-card.jsx` e `services-data.js`.

O tema fica em [`index.css`](src/index.css). Para reaproveitar a paleta e a tipografia, use classes como `bg-imperial-surface`, `text-imperial-gold`, `text-imperial-muted` e `font-display`.

## Integração

- Cada integrante cria sua branch a partir da `master` atualizada e integra por pull request revisado pela equipe.
- O Hero e o catálogo vão abrir o mesmo agendamento. Pedro Berçam e Pedro Henrique combinam os identificadores dos serviços para que o formulário receba a seleção feita no catálogo.
- Robson confirma com a empresa o número do WhatsApp e o expediente para uso no contato, no rodapé e no agendamento.
- Avisem o grupo antes de editar arquivos compartilhados como `App.jsx` e `index.css`. Antes de abrir o pull request, rodem `npm run lint` e `npm run build` e confiram a seção no celular e no desktop.

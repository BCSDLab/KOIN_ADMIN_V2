# KOIN ADMIN V2

Project - [KOIN_ADMIN](https://github.com/BCSDLab/KOIN_ADMIN) Renewal

Backoffice for [KOIN_WEB](https://koreatech.in/) and [BCSD Lab](https://bcsdlab.com/)

# Learn Our Stack

- Main UI Library/Framework
  - [React](https://reactjs.org/docs/hello-world.html)
  - [Create-React-App](https://create-react-app.dev/)
- Language
  - [TypeScript](https://github.com/typescript-cheatsheets/react)
- Server State Management Library
  - [RTK-Query](https://redux-toolkit.js.org/rtk-query/overview)
- Routing Library
  - [React Router v6](https://reactrouter.com/docs/en/v6/getting-started/tutorial)
- Linting Library
  - [ESLint](https://eslint.org/docs/latest/user-guide/getting-started)
- Styling Library
  - [Ant Design](https://ant.design/docs/react/introduce)
  - [Styled-Components](https://styled-components.com/docs)

## Deployment

The **Deploy** workflow deploys `develop` pushes to Stage and runs against `main` only when manually dispatched. Both targets use AWS Systems Manager.

Before dispatching to `main`, apply [`bcsdpdevops/infra/iam`](https://github.com/BCSDLab/bcsdpdevops/tree/main/infra/iam) and configure the repository variables `PROD_DEPLOY_ROLE_ARN` (Admin production deploy role), `PROD_RELEASE_BUCKET` (KOIN releases bucket), and `PROD_INSTANCE_ID` (production SSM managed instance). Stage continues to use the existing `STAGE_*` variables.

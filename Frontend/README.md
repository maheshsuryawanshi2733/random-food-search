# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Using an API key (Vite frontend)

1. Create a file called `.env.local` in the project root and add your API key there. Do NOT commit this file.

```
VITE_RECIPE_API_KEY=your_real_api_key_here
VITE_USE_API=true
```

2. The project includes a tiny helper in `src/services/api.js` that demonstrates how to read `import.meta.env.VITE_RECIPE_API_KEY` and use it in fetch requests.

3. In `src/components/HomePage.jsx`, set `VITE_USE_API=true` to make the homepage query the remote API instead of the local dummy data.

Note: Environment variables prefixed with `VITE_` are embedded into the client bundle and therefore not suitable for private secrets. If your API key must remain secret, create a small server-side proxy (Node, serverless function, etc.) and keep the secret in server env vars instead.

## Optional: Run a local backend proxy (recommended for secret API keys)

1. Create a backend folder: `backend/`
2. Copy `backend/.env.example` to `backend/.env` and set `RECIPE_API_KEY` to your real key.
3. Install backend dependencies and start the server in the `backend` folder:

```bash
cd backend
npm install
npm run dev
```

4. Point the frontend at the proxy by adding to `.env.local` in project root:

```
VITE_USE_API=false
VITE_USE_PROXY=true
VITE_PROXY_URL=http://localhost:3000/api
```

5. Start the frontend: `npm run dev` and go to `http://localhost:5173`.

6. The frontend will call `VITE_PROXY_URL` (server) for recipes; the server forwards requests to the external API using `RECIPE_API_KEY` from `backend/.env`.

Security reminder: never commit backend `.env` files or any API keys to source control.

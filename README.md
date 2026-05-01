# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Contact form email setup

- Sign up at https://www.emailjs.com and add an email service.
- Create a template with variables: `user_name`, `user_email`, `subject`, `message`. Set the destination email in the template.
- Get IDs: Service ID, Template ID and Public Key (User ID).
- Create a `.env` file by copying `.env.example` and fill the values:

	- `VITE_EMAILJS_SERVICE_ID=...`
	- `VITE_EMAILJS_TEMPLATE_ID=...`
	- `VITE_EMAILJS_PUBLIC_KEY=...`

- Install dependencies:

```bash
npm install
```

- Run the dev server:

```bash
npm run dev
```

The contact form will send emails using EmailJS on submit once configured.

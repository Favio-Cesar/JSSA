# Javascript Script Analyzer V.0.1

JavaScript Script Analyzer is a web application designed to analyze and extract the scripts used by a webpage.

It scans the source code of a given URL to identify external JavaScript libraries, frameworks, and tools integrated into the page.

This tool helps developers, security analysts, and web enthusiasts quickly understand the dependencies of a website and track the technologies it relies on.

- Made with Remix : 📖 [Remix docs](https://remix.run/docs)

## Important Disclaimer:

This tool is intended solely for research and educational purposes.

It is not designed for any malicious activity or unauthorized access to websites.

It only reads publicly accessible information from webpages and does not perform any action that could negatively impact the website being analyzed.

## Set up

You will need to run Ollama and have preinstalled "codellama:13b" before runnning this web app.

If you want to change the model, you just have to change the name on app/scripts/api.analyze-script.ts

## Styling

- Uses Tailwind

## Development

Run the dev server:

```shellscript
npm run dev
```

## Deployment

First, build your app for production:

```sh
npm run build
```

Then run the app in production mode:

```sh
npm start
```

Now you'll need to pick a host to deploy it to.

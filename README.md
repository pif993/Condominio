# Condominio AI

Applicazione desktop macOS per monitorare spese condominiali e richiedere analisi guidate a Gemini.

## Sicurezza

- dati e chiave Gemini cifrati tramite `safeStorage` di Electron (Portachiavi macOS);
- API key accessibile soltanto al processo principale;
- renderer isolato, sandbox attiva, Node.js disabilitato;
- IPC con validazione e limiti, finestre esterne bloccate;
- invio a Gemini solo su azione esplicita e senza identificativi interni.

## Avvio

```bash
npm install
npm run dev
```

Per una build di produzione: `npm run build`. Prima della distribuzione vanno aggiunti firma Apple, notarizzazione e un audit indipendente: nessun software può promettere sicurezza assoluta.

# Condominio AI

Applicazione desktop macOS per monitorare spese condominiali e richiedere analisi guidate a Gemini.

## Sicurezza

- dati e chiave Gemini cifrati tramite `safeStorage` di Electron (Portachiavi macOS);
- API key accessibile soltanto al processo principale;
- renderer isolato, sandbox attiva, Node.js disabilitato;
- IPC con validazione e limiti, finestre esterne bloccate;
- invio a Gemini solo su azione esplicita e senza identificativi interni.

## Installazione standalone (consigliata)

Scarica dalla sezione **Releases** il file adatto al tuo Mac:

- `arm64.dmg` per Mac con chip Apple Silicon (M1 o successivi);
- `x64.dmg` per Mac Intel.

Apri il DMG e trascina **Condominio AI** in Applicazioni. Non servono Node.js, npm o un terminale. L'app richiede **macOS 11 Big Sur o successivo**: Electron aggiornato non può essere eseguito in sicurezza su versioni precedenti.

Ogni tag Git `v*` genera automaticamente DMG e ZIP precompilati per Intel e Apple Silicon. Per distribuire pubblicamente una release firmata e notarizzata, configurare i secret GitHub `MAC_CERTIFICATE`, `MAC_CERTIFICATE_PASSWORD`, `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD` e `APPLE_TEAM_ID`.

## Sviluppo

```bash
npm install
npm run dev
```

Per lo sviluppo è supportato Node.js 22.12 o successivo. Per generare localmente il pacchetto nativo usare `npm run dist:mac`.

Prima della distribuzione pubblica vanno verificati firma Apple, notarizzazione e audit indipendente: nessun software può promettere sicurezza assoluta.

## macOS Catalina

Per i Mac Intel che non possono essere aggiornati oltre macOS 10.15.x è disponibile una variante transitoria separata in [`macos-catalina/`](macos-catalina/README.md). La relativa release si genera con un tag come `v0.1.0-catalina` oppure localmente con `npm run dist:catalina`.

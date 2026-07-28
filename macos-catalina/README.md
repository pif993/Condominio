# Condominio AI per macOS Catalina 10.15.x

Questa cartella contiene la configurazione della variante separata destinata esclusivamente ai Mac Intel con macOS Catalina. Apple non ha pubblicato macOS 10.15.8: l'ultima versione ufficiale di Catalina è 10.15.7, incluse le successive Security Update.

## Installazione precompilata

Nella pagina **Releases** scaricare `Condominio-AI-Catalina-*-x64.dmg`. Non occorrono Node.js o npm sul Mac di destinazione.

## Build locale

Dalla radice del repository, con Node.js 22.12 o successivo:

```bash
npm ci
npm run dist:catalina
```

Gli installer vengono generati in `release-catalina/`. La variante usa Electron 32.3.3, l'ultima linea del progetto compatibile con Catalina, mentre condivide il codice applicativo e le protezioni del vault con la versione principale.

## Avvertenza di sicurezza

Electron 32 e il Chromium incluso non ricevono più aggiornamenti di sicurezza. La cifratura locale tramite Portachiavi, la sandbox e l'isolamento del renderer restano attivi, ma non eliminano i rischi di un runtime e di un sistema operativo fuori supporto.

Questa build è quindi una soluzione transitoria. Si raccomanda di aggiornare macOS e passare appena possibile alla release principale. Per distribuzione a terzi sono comunque obbligatorie firma Developer ID, notarizzazione Apple e verifica indipendente.

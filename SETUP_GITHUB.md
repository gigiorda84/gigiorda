# Guida per Configurare GitHub con TAM Community App

Questa guida ti aiuterà a configurare il repository GitHub per il progetto TAM Community App.

## Prerequisiti

1. Un account GitHub
2. Git installato sul tuo computer
3. Accesso al repository https://github.com/gigiorda84/gigiorda

## Passi per Configurare GitHub

### 1. Clonare il Repository

```bash
git clone https://github.com/gigiorda84/gigiorda.git
cd gigiorda
```

### 2. Configurare le Credenziali GitHub

Per evitare di inserire username e password ad ogni push, configura le credenziali:

```bash
# Configurazione globale
git config --global user.name "Il Tuo Nome"
git config --global user.email "tua.email@esempio.com"

# Configurazione del token di accesso (consigliato)
# Vai su GitHub > Settings > Developer settings > Personal access tokens
# Genera un nuovo token con i permessi "repo"
```

### 3. Configurare GitHub Pages (Opzionale)

Per pubblicare la documentazione del progetto:

1. Vai su GitHub > Repository > Settings > Pages
2. Seleziona il branch "main" e la cartella "/docs"
3. Clicca su "Save"

La documentazione sarà disponibile all'indirizzo: https://gigiorda84.github.io/gigiorda/

### 4. Configurare le GitHub Actions (Opzionale)

Per automatizzare il deploy dell'app:

1. Crea una directory `.github/workflows` nel repository
2. Crea un file `deploy.yml` con il seguente contenuto:

```yaml
name: Deploy TAM Community App

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
          
      - name: Install Frontend Dependencies
        run: |
          cd frontend
          npm install
          
      - name: Build Frontend
        run: |
          cd frontend
          npm run build
          
      - name: Setup Python
        uses: actions/setup-python@v2
        with:
          python-version: '3.9'
          
      - name: Install Backend Dependencies
        run: |
          cd backend
          pip install -r requirements.txt
          
      - name: Copy Frontend to Backend
        run: |
          cp -r frontend/dist/* backend/src/static/
          
      # Aggiungi qui i passi per il deploy su server
```

### 5. Proteggere il Branch Principale

Per proteggere il branch principale:

1. Vai su GitHub > Repository > Settings > Branches
2. Clicca su "Add rule"
3. Inserisci "main" come pattern
4. Seleziona "Require pull request reviews before merging"
5. Clicca su "Create"

## Workflow di Sviluppo Consigliato

1. **Crea un branch per ogni feature/fix**:
   ```bash
   git checkout -b feature/nome-feature
   ```

2. **Sviluppa e testa localmente**:
   ```bash
   # Frontend
   cd frontend
   npm install
   npm run dev
   
   # Backend
   cd backend
   python -m venv venv
   source venv/bin/activate  # Linux/Mac
   pip install -r requirements.txt
   python src/main.py
   ```

3. **Commit delle modifiche**:
   ```bash
   git add .
   git commit -m "Descrizione chiara della modifica"
   ```

4. **Push del branch**:
   ```bash
   git push origin feature/nome-feature
   ```

5. **Crea una Pull Request** su GitHub

6. **Dopo l'approvazione, merge nel branch principale**:
   ```bash
   git checkout main
   git pull
   git merge feature/nome-feature
   git push
   ```

## Gestione delle Issue

1. **Crea issue dettagliate** per bug o nuove funzionalità
2. **Assegna etichette** appropriate (bug, enhancement, documentation, etc.)
3. **Collega le PR alle issue** usando le keyword (es. "Fixes #123")
4. **Chiudi le issue** quando il lavoro è completato

## Suggerimenti Utili

- **Mantieni aggiornato il README** con informazioni rilevanti
- **Documenta le API** nel file `docs/API.md`
- **Aggiorna il CHANGELOG** quando rilasci nuove versioni
- **Usa i tag semantici** per le versioni (es. v1.0.0)

## Risorse Utili

- [GitHub Docs](https://docs.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [GitHub Flow](https://guides.github.com/introduction/flow/)

---

Per qualsiasi domanda, contatta il team TAM Community all'indirizzo info@tam-community.org


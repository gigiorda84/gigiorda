# TAM Community App 🌟

**Tempio dell'Anima Mundi - Community Management Platform**

Una Progressive Web App completa per la gestione trasparente e collaborativa del progetto Tempio dell'Anima Mundi (TAM) a Corio Bassa (TO).

## 🎯 Panoramica del Progetto

Il TAM Community App è una piattaforma digitale innovativa progettata per supportare la comunità del Tempio dell'Anima Mundi nella gestione collaborativa del progetto. L'app implementa i principi delle Teal Organizations di Frederic Laloux, promuovendo autogestione, integrità e scopo evolutivo.

## ✨ Caratteristiche Principali

### 📱 Progressive Web App (PWA)
- **Installabile** su tutti i dispositivi (mobile, tablet, desktop)
- **Funzionalità offline** con service worker
- **Design responsive** ottimizzato per ogni schermo
- **Performance elevate** con caricamento rapido

### 🏗️ Gestione Progetti Trasparente
- **Dashboard in tempo reale** con statistiche del progetto
- **4 Team specializzati**: Costruzioni, Ristrutturazioni, Riqualifica Bosco, Comunicazione
- **Monitoraggio progressi** con percentuali di completamento
- **Budget trasparente** con tracking completo delle spese

### 🎮 Sistema Gamificato per Volontari
- **Crediti volontariato** per ogni contributo
- **Livelli progressivi**: da Volontario a Custode della Visione
- **Classifiche** e riconoscimenti comunitari
- **Missioni speciali** per eventi importanti

### 📊 Funzionalità Complete
- **Calendario globale** con eventi e attività
- **Galleria fotografica** per documentare i progressi
- **Centro comunicazioni** per messaggi e annunci
- **Profili personali** con contributi e achievements
- **Data entry completo** per gestione contenuti

## 🛠️ Tecnologie Utilizzate

### Frontend
- **React 18** con Vite per sviluppo rapido
- **Tailwind CSS** per styling moderno
- **Shadcn/UI** per componenti professionali
- **Lucide Icons** per iconografia coerente
- **Recharts** per visualizzazioni dati

### Backend
- **Flask** (Python) per API robuste
- **Notion API** per database cloud
- **CORS** per integrazione frontend-backend
- **File upload** per gestione immagini

### Database
- **Notion** come database principale
- **7 database strutturati** per gestione completa
- **Sincronizzazione bidirezionale** app-database
- **Backup automatico** su cloud

## 🚀 Installazione Rapida

### Prerequisiti
- Node.js 18+ e npm/pnpm
- Python 3.8+ e pip
- Account Notion con integrazione configurata

### 1. Clone del Repository
```bash
git clone https://github.com/gigiorda84/gigiorda.git
cd gigiorda
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run build
```

### 3. Setup Backend
```bash
cd ../backend
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate   # Windows
pip install -r requirements.txt
```

### 4. Configurazione Notion
```bash
# Copia il file di esempio
cp .env.example .env

# Modifica .env con i tuoi dati:
# NOTION_TOKEN=your_notion_token
# NOTION_DATABASE_TEAMS=your_teams_db_id
# ... (altri database IDs)
```

### 5. Avvio Applicazione
```bash
# Copia frontend nel backend
cp -r ../frontend/dist/* src/static/

# Avvia il server
python src/main.py
```

L'app sarà disponibile su `http://localhost:5000`

## 📁 Struttura del Progetto

```
tam-community-project/
├── frontend/                 # React PWA
│   ├── src/
│   │   ├── components/      # Componenti React
│   │   ├── pages/          # Pagine principali
│   │   └── utils/          # Utilità e helpers
│   ├── public/             # File statici e PWA
│   └── package.json        # Dipendenze frontend
├── backend/                 # Flask API Server
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── static/         # Frontend buildato
│   │   └── main.py         # Server principale
│   ├── requirements.txt    # Dipendenze Python
│   └── .env.example       # Template configurazione
├── docs/                   # Documentazione completa
├── notion-data/           # File CSV per import Notion
└── README.md             # Questo file
```

## 🎨 Screenshots

### Dashboard Principale
![Dashboard](docs/screenshots/dashboard.png)
*Vista d'insieme con statistiche in tempo reale*

### Gestione Team
![Teams](docs/screenshots/teams.png)
*Monitoraggio progressi dei 4 team specializzati*

### Budget Trasparente
![Budget](docs/screenshots/budget.png)
*Tracking completo di entrate e spese*

## 🔧 Configurazione Avanzata

### Database Notion
L'app utilizza 7 database Notion interconnessi:

1. **Teams** - Gestione team e progressi
2. **Events** - Calendario eventi e attività
3. **Gallery** - Documentazione fotografica
4. **Budget** - Transazioni finanziarie
5. **Volunteers** - Sistema volontariato gamificato
6. **Messages** - Comunicazioni comunitarie
7. **Users** - Profili e permessi utenti

### Importazione Dati
I file CSV nella cartella `notion-data/` contengono dati di esempio pronti per l'importazione in Notion.

### Personalizzazione
- Modifica i colori in `frontend/src/index.css`
- Personalizza i componenti in `frontend/src/components/`
- Aggiungi nuove API in `backend/src/routes/`

## 🌍 Deploy in Produzione

### Opzioni di Deploy
1. **Vercel/Netlify** per frontend statico
2. **Heroku/Railway** per backend Flask
3. **Docker** per containerizzazione completa
4. **VPS** per controllo totale

### Variabili d'Ambiente Produzione
```bash
NOTION_TOKEN=your_production_token
FLASK_ENV=production
CORS_ORIGINS=https://yourdomain.com
```

## 🤝 Contribuire al Progetto

### Come Contribuire
1. Fork del repository
2. Crea un branch per la tua feature (`git checkout -b feature/AmazingFeature`)
3. Commit delle modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push del branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

### Linee Guida
- Segui le convenzioni di codice esistenti
- Aggiungi test per nuove funzionalità
- Aggiorna la documentazione quando necessario
- Usa commit messages descrittivi

## 📚 Documentazione Completa

- [**Guida Installazione**](docs/INSTALLATION_GUIDE.md) - Setup dettagliato
- [**Configurazione Notion**](docs/TAM_CSV_Import_Guide.md) - Setup database
- [**API Documentation**](docs/TAM_Community_App_Complete_Package.md) - Riferimento API
- [**Architettura**](docs/TAM_Data_Entry_Implementation_Complete.md) - Dettagli tecnici

## 🎊 Il Progetto TAM

### Visione
Il Tempio dell'Anima Mundi è un esperimento rivoluzionario dove 200 individui co-creano un luogo di trasformazione seguendo i principi delle Teal Organizations.

### Investimento
- **Totale**: €500,000 in 4 anni
- **200 Custodi**: €500/anno per 4 anni
- **Fase 1**: Area camping naturale
- **Fase 2**: Residenza custodi
- **Fase 3-4**: Restauro mulini storici

### Valori Fondamentali
- **Autogestione** - Assenza di gerarchia tradizionale
- **Integrità** - Portare il proprio sé autentico
- **Scopo Evolutivo** - Sintonizzarsi con la direzione del progetto

## 📞 Contatti e Supporto

- **Website**: [tam-community.org](https://tam-community.org)
- **Email**: info@tam-community.org
- **GitHub**: [github.com/gigiorda84/gigiorda](https://github.com/gigiorda84/gigiorda)
- **Discord**: [TAM Community](https://discord.gg/tam-community)

## 📄 Licenza

Questo progetto è rilasciato sotto licenza MIT. Vedi il file [LICENSE](LICENSE) per i dettagli.

---

**Fatto con ❤️ per la comunità TAM**

*"Un luogo dove l'anima del mondo può manifestarsi attraverso la co-creazione consapevole"*


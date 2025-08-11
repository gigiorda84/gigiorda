# TAM Community App - Pacchetto Completo

## 📋 **PANORAMICA DEL PROGETTO**

La TAM Community App è una Progressive Web App (PWA) completa per la gestione trasparente e collaborativa del progetto Tempio dell'Anima Mundi. L'app integra Notion come database backend e offre funzionalità complete di data entry e visualizzazione.

## 🏗️ **ARCHITETTURA DEL SISTEMA**

### **Frontend (React + Vite)**
- **Framework**: React 18 con Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **PWA**: Service Worker + Manifest
- **Responsive**: Design mobile-first

### **Backend (Flask)**
- **Framework**: Flask Python
- **API**: RESTful con integrazione Notion
- **CORS**: Configurato per frontend
- **Upload**: Gestione file immagini
- **Environment**: Variabili d'ambiente sicure

### **Database (Notion)**
- **7 Database strutturati**:
  - Teams (Gestione team)
  - Events (Calendario eventi)
  - Gallery (Galleria foto)
  - Budget (Trasparenza finanziaria)
  - Volunteers (Sistema volontariato)
  - Messages (Comunicazioni)
  - Users (Gestione utenti)

## 📁 **STRUTTURA DEL PROGETTO**

```
tam-community-app/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── icons/                 # Icone PWA
├── src/
│   ├── components/            # Componenti React
│   │   ├── Dashboard.jsx
│   │   ├── Teams.jsx
│   │   ├── CalendarPage.jsx
│   │   ├── Gallery.jsx
│   │   ├── Budget.jsx
│   │   ├── Volunteers.jsx
│   │   ├── Messages.jsx
│   │   ├── Profile.jsx
│   │   ├── DataEntry.jsx
│   │   ├── TeamForm.jsx
│   │   ├── EventForm.jsx
│   │   ├── ImageUpload.jsx
│   │   └── GalleryManager.jsx
│   ├── App.jsx               # Componente principale
│   ├── App.css              # Stili principali
│   └── main.jsx             # Entry point
├── package.json             # Dipendenze frontend
└── vite.config.js          # Configurazione Vite

tam-backend/
├── src/
│   ├── routes/
│   │   ├── notion.py        # API Notion (lettura)
│   │   └── crud.py          # API CRUD (scrittura)
│   ├── static/              # File frontend buildati
│   └── main.py              # Server Flask principale
├── uploads/                 # Directory upload file
├── requirements.txt         # Dipendenze Python
├── .env                     # Variabili d'ambiente
└── .env.example            # Template variabili
```

## 🚀 **INSTALLAZIONE E SETUP**

### **1. Prerequisiti**
```bash
# Node.js 18+ e npm
node --version
npm --version

# Python 3.11+ e pip
python3 --version
pip3 --version
```

### **2. Setup Frontend**
```bash
# Clona o copia la directory tam-community-app
cd tam-community-app

# Installa dipendenze
npm install

# Avvia server di sviluppo
npm run dev

# Build per produzione
npm run build
```

### **3. Setup Backend**
```bash
# Clona o copia la directory tam-backend
cd tam-backend

# Crea ambiente virtuale
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate   # Windows

# Installa dipendenze
pip install -r requirements.txt

# Configura variabili d'ambiente
cp .env.example .env
# Modifica .env con i tuoi valori

# Avvia server
python src/main.py
```

### **4. Configurazione Notion**

#### **A. Crea Integrazione**
1. Vai su https://www.notion.so/my-integrations
2. Clicca "New integration"
3. Nome: "TAM Community App"
4. Workspace: Seleziona il tuo workspace
5. Capabilities: Abilita tutte (Read, Update, Insert content)

#### **B. Ottieni Token**
1. Copia il "Internal Integration Secret"
2. Aggiorna `.env` con il token:
```
NOTION_TOKEN=ntn_your_token_here
```

#### **C. Crea Database**
Importa i file CSV forniti in Notion:
- TAM_Teams_Database.csv
- TAM_Events_Database.csv
- TAM_Gallery_Database.csv
- TAM_Budget_Database.csv
- TAM_Volunteers_Database.csv
- TAM_Messages_Database.csv
- TAM_Users_Database.csv

#### **D. Configura Accesso**
1. Vai all'integrazione creata
2. Tab "Access" → "Edit access"
3. Aggiungi tutti i database TAM
4. Clicca "Update access"

#### **E. Ottieni ID Database**
Per ogni database, copia l'ID dall'URL:
```
https://notion.so/database_id_qui
```

Aggiorna `.env`:
```
NOTION_DATABASE_TEAMS=your_teams_db_id
NOTION_DATABASE_EVENTS=your_events_db_id
# ... altri database
```

## 🔧 **CONFIGURAZIONE COMPLETA**

### **File .env Backend**
```env
# Notion API Configuration
NOTION_TOKEN=ntn_your_integration_token
NOTION_DATABASE_TEAMS=your_teams_database_id
NOTION_DATABASE_EVENTS=your_events_database_id
NOTION_DATABASE_GALLERY=your_gallery_database_id
NOTION_DATABASE_BUDGET=your_budget_database_id
NOTION_DATABASE_VOLUNTEERS=your_volunteers_database_id
NOTION_DATABASE_MESSAGES=your_messages_database_id
NOTION_DATABASE_USERS=your_users_database_id

# Flask Configuration
FLASK_SECRET_KEY=your_secret_key_here
FLASK_ENV=development
```

### **Dipendenze Frontend (package.json)**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.3",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.24",
    "tailwindcss": "^3.3.0",
    "vite": "^4.4.5"
  }
}
```

### **Dipendenze Backend (requirements.txt)**
```txt
Flask==2.3.2
Flask-CORS==4.0.0
notion-client==2.0.0
python-dotenv==1.0.0
requests==2.31.0
Pillow==10.0.0
```

## 🌐 **DEPLOYMENT**

### **Opzione 1: Deploy Locale**
```bash
# Build frontend
cd tam-community-app
npm run build

# Copia build nel backend
cp -r dist/* ../tam-backend/src/static/

# Avvia backend
cd ../tam-backend
python src/main.py
```

### **Opzione 2: Deploy Cloud**
L'app è configurata per deploy su:
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, DigitalOcean
- **Database**: Notion (già cloud)

## 📱 **FUNZIONALITÀ IMPLEMENTATE**

### **✅ Visualizzazione Dati**
- Dashboard con statistiche in tempo reale
- Gestione team con progressi
- Calendario eventi interattivo
- Galleria fotografica
- Budget trasparente
- Sistema volontariato gamificato
- Centro comunicazioni
- Profili utenti

### **✅ Data Entry**
- Creazione/modifica team
- Aggiunta eventi
- Upload foto galleria
- Gestione transazioni budget
- Registrazione volontari
- Invio messaggi
- Gestione utenti

### **✅ PWA Features**
- Installabile su mobile/desktop
- Funzionalità offline
- Notifiche push (configurabili)
- Design responsive
- Performance ottimizzate

## 🔍 **TROUBLESHOOTING**

### **Problema: Token Notion non valido**
```bash
# Verifica token
curl -H "Authorization: Bearer YOUR_TOKEN" \
     -H "Notion-Version: 2022-06-28" \
     https://api.notion.com/v1/users/me

# Se errore 401, rigenera token in Notion
```

### **Problema: Database non accessibile**
1. Verifica che l'integrazione abbia accesso al database
2. Controlla che gli ID database siano corretti
3. Assicurati che i permessi siano configurati

### **Problema: CORS Error**
```python
# Verifica configurazione CORS in main.py
from flask_cors import CORS
CORS(app, origins=["http://localhost:5173", "your-domain.com"])
```

## 📞 **SUPPORTO**

### **Log e Debug**
```bash
# Backend logs
tail -f tam-backend/logs/app.log

# Frontend console
# Apri DevTools → Console nel browser
```

### **Test API**
```bash
# Test connessione Notion
python test_notion_api.py

# Test endpoint backend
curl http://localhost:5000/api/notion/teams
```

## 🎯 **PROSSIMI SVILUPPI**

### **Funzionalità Suggerite**
- [ ] Notifiche push in tempo reale
- [ ] Chat integrata
- [ ] Sistema di approvazione workflow
- [ ] Dashboard personalizzabili
- [ ] Export dati PDF/Excel
- [ ] Integrazione calendario esterno
- [ ] Sistema di backup automatico

### **Miglioramenti Tecnici**
- [ ] Test automatizzati
- [ ] CI/CD pipeline
- [ ] Monitoring e analytics
- [ ] Caching avanzato
- [ ] Ottimizzazioni performance
- [ ] Security audit

---

**Versione**: 2.1 - Complete Package  
**Data**: 9 Agosto 2025  
**Stato**: ✅ Pronto per produzione

**La TAM Community App è pronta per supportare la gestione trasparente e collaborativa del progetto Tempio dell'Anima Mundi!** 🌟


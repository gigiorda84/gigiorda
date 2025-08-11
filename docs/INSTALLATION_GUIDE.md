# TAM Community App - Guida Installazione Rapida

## 🚀 **INSTALLAZIONE IN 5 MINUTI**

### **1. Estrai l'archivio**
```bash
tar -xzf TAM_Community_App_Complete.tar.gz
cd tam-community-app
```

### **2. Setup Frontend**
```bash
npm install
npm run build
```

### **3. Setup Backend**
```bash
cd ../tam-backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### **4. Configura Notion**
1. **Crea integrazione**: https://www.notion.so/my-integrations
2. **Copia token** e aggiorna `.env`:
```env
NOTION_TOKEN=ntn_your_token_here
```
3. **Importa database CSV** in Notion
4. **Copia ID database** e aggiorna `.env`
5. **Configura accesso** integrazione ai database

### **5. Avvia l'app**
```bash
# Copia frontend nel backend
cp -r ../tam-community-app/dist/* src/static/

# Avvia server
python src/main.py
```

### **6. Accedi all'app**
Apri: http://localhost:5000

## 🔧 **CONFIGURAZIONE NOTION DETTAGLIATA**

### **A. Crea Integrazione**
1. Vai su https://www.notion.so/my-integrations
2. "New integration" → Nome: "TAM Community App"
3. Abilita: Read content, Update content, Insert content

### **B. Importa Database**
Per ogni file CSV:
1. In Notion: "/" → "Table" → "Import" → "CSV"
2. Carica il file CSV
3. Configura tipi di campo se necessario

### **C. Configura Accesso**
1. Integrazione → "Access" → "Edit access"
2. Cerca "TAM" e seleziona tutti i database
3. "Update access"

### **D. Ottieni ID Database**
Dall'URL di ogni database:
```
https://notion.so/DATABASE_ID_QUI
```

## 📁 **FILE INCLUSI**

- `tam-community-app/` - Frontend React
- `tam-backend/` - Backend Flask
- `TAM_*_Database.csv` - Database Notion (7 file)
- `TAM_Community_App_Complete_Package.md` - Documentazione completa
- `INSTALLATION_GUIDE.md` - Questa guida

## 🆘 **RISOLUZIONE PROBLEMI**

### **Errore: Token non valido**
- Rigenera token in Notion
- Verifica che l'integrazione abbia accesso ai database

### **Errore: Database non trovato**
- Controlla ID database in `.env`
- Verifica che i database siano stati importati correttamente

### **Errore: CORS**
- Verifica che il frontend sia servito dal backend
- Controlla configurazione CORS in `main.py`

## 📞 **SUPPORTO**

Per problemi o domande:
1. Controlla la documentazione completa
2. Verifica i log del server
3. Testa le API con `test_notion_api.py`

---

**L'app TAM Community è pronta per gestire il progetto Tempio dell'Anima Mundi!** 🌟


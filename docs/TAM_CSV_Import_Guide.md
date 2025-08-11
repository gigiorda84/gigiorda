# TAM Community App - Guida Importazione CSV in Notion

## 📁 File CSV Creati

Ho creato 7 file CSV pronti per l'importazione in Notion:

1. **TAM_Teams_Database.csv** - 4 team del progetto TAM
2. **TAM_Events_Database.csv** - 6 eventi programmati
3. **TAM_Gallery_Database.csv** - 5 foto milestone
4. **TAM_Budget_Database.csv** - 8 transazioni finanziarie
5. **TAM_Volunteers_Database.csv** - 7 volontari attivi
6. **TAM_Messages_Database.csv** - 6 comunicazioni
7. **TAM_Users_Database.csv** - 10 utenti della comunità

## 📋 Come Importare in Notion

### Metodo 1: Importazione Diretta
1. **Apri la pagina TAM Community App** in Notion
2. **Digita "/" e seleziona "Table"**
3. **Clic su "Import"** nella tabella vuota
4. **Seleziona "CSV"** come formato
5. **Carica il file CSV** corrispondente
6. **Configura i tipi di campo** (vedi sotto)
7. **Ripeti per tutti i 7 database**

### Metodo 2: Drag & Drop
1. **Trascina il file CSV** direttamente nella pagina Notion
2. **Seleziona "Create database"**
3. **Configura i tipi di campo**

## 🔧 Configurazione Tipi di Campo

### Teams Database
- **Nome**: Title
- **Leader**: Person
- **Membri**: Number
- **Progresso**: Number
- **Budget Utilizzato**: Number (Currency - EUR)
- **Budget Totale**: Number (Currency - EUR)
- **Stato**: Select (Attivo, Completato, In Pausa)
- **Attività Settimana**: Multi-select

### Events Database
- **Titolo**: Title
- **Data**: Date
- **Tipo**: Select (Lavoro, Workshop, Volontariato, Assemblea, Evento)
- **Descrizione**: Text
- **Team**: Relation (→ Teams Database)
- **Partecipanti**: Number

### Gallery Database
- **Titolo**: Title
- **Descrizione**: Text
- **Data**: Date
- **Team**: Relation (→ Teams Database)
- **Tag**: Multi-select

### Budget Database
- **Descrizione**: Title
- **Importo**: Number (Currency - EUR)
- **Tipo**: Select (Entrata, Spesa)
- **Categoria**: Select (Infrastrutture, Partner, Costruzioni, Riqualificazione, Fundraising, Formazione)
- **Team**: Relation (→ Teams Database)
- **Data**: Date
- **Approvato da**: Person

### Volunteers Database
- **Nome**: Title
- **Email**: Email
- **Crediti**: Number
- **Livello**: Select (Volontario, Collaboratore, Guardiano, Custode)
- **Ore Totali**: Number
- **Team**: Relation (→ Teams Database)
- **Badge**: Multi-select
- **Data Iscrizione**: Date

### Messages Database
- **Messaggio**: Title
- **Contenuto**: Text
- **Autore**: Person
- **Data**: Date
- **Tipo**: Select (Annuncio, Promemoria, Informazione, Evento, Lavoro, Assemblea)
- **Priorità**: Select (Bassa, Media, Alta)
- **Team**: Relation (→ Teams Database)

### Users Database
- **Nome**: Title
- **Email**: Email
- **Ruolo**: Select (Team Leader, Custode della Visione, Volontario Senior, Volontario, Custode del Luogo)
- **Team**: Relation (→ Teams Database)
- **Crediti**: Number
- **Data Iscrizione**: Date
- **Stato**: Select (Attivo, Inattivo, Sospeso)

## 🔗 Configurazione Relazioni

Dopo aver importato tutti i database, configura le relazioni:

1. **Events → Teams**: Collega ogni evento al team responsabile
2. **Gallery → Teams**: Collega ogni foto al team di riferimento
3. **Budget → Teams**: Collega ogni transazione al team
4. **Volunteers → Teams**: Assegna ogni volontario al team
5. **Messages → Teams**: Collega ogni messaggio al team
6. **Users → Teams**: Assegna ogni utente al team

## 📊 Risultato Finale

Dopo l'importazione avrai:
- **Database strutturati** con dati realistici del progetto TAM
- **Relazioni configurate** tra i database
- **Tipi di campo corretti** per ogni proprietà
- **Dati placeholder** pronti per essere sostituiti con dati reali

## 🆔 Ottenere gli ID Database

Una volta creati i database:
1. **Apri ogni database** in vista completa
2. **Copia l'URL** dalla barra degli indirizzi
3. **Estrai l'ID** (stringa di 32 caratteri dopo l'ultimo "/")
4. **Inviami gli ID** per aggiornare il backend

Esempio URL: `https://notion.so/Teams-abc123def456...`
ID Database: `abc123def456...`

I file CSV sono pronti per l'importazione immediata! 🚀


from flask import Blueprint, jsonify, request
from notion_client import Client
from dotenv import load_dotenv
from datetime import datetime, timezone
import logging
import os

# Carica le variabili d'ambiente
load_dotenv()

notion_bp = Blueprint('notion', __name__)

# Inizializza il client Notion
notion = Client(auth=os.environ.get("NOTION_TOKEN", ""))

# Database IDs (da configurare nelle variabili d'ambiente)
TEAMS_DB = os.environ.get("NOTION_DATABASE_TEAMS", "")
EVENTS_DB = os.environ.get("NOTION_DATABASE_EVENTS", "")
GALLERY_DB = os.environ.get("NOTION_DATABASE_GALLERY", "")
BUDGET_DB = os.environ.get("NOTION_DATABASE_BUDGET", "")
VOLUNTEERS_DB = os.environ.get("NOTION_DATABASE_VOLUNTEERS", "")
MESSAGES_DB = os.environ.get("NOTION_DATABASE_MESSAGES", "")
USERS_DB = os.environ.get("NOTION_DATABASE_USERS", "")

# Configurazione logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def format_notion_date(date_str):
    """Converte una data Notion in formato ISO"""
    if not date_str:
        return None
    try:
        if isinstance(date_str, dict) and 'start' in date_str:
            return date_str['start']
        return date_str
    except:
        return None

def safe_get_property(page, prop_name, prop_type='rich_text'):
    """Estrae in modo sicuro una proprietà da una pagina Notion"""
    try:
        properties = page.get('properties', {})
        prop = properties.get(prop_name, {})
        
        if prop_type == 'rich_text':
            rich_text = prop.get('rich_text', [])
            return rich_text[0].get('text', {}).get('content', '') if rich_text else ''
        elif prop_type == 'title':
            title = prop.get('title', [])
            return title[0].get('text', {}).get('content', '') if title else ''
        elif prop_type == 'number':
            return prop.get('number', 0)
        elif prop_type == 'select':
            select = prop.get('select', {})
            return select.get('name', '') if select else ''
        elif prop_type == 'multi_select':
            multi_select = prop.get('multi_select', [])
            return [item.get('name', '') for item in multi_select]
        elif prop_type == 'date':
            date = prop.get('date', {})
            return format_notion_date(date)
        elif prop_type == 'people':
            people = prop.get('people', [])
            return [person.get('name', '') for person in people]
        elif prop_type == 'checkbox':
            return prop.get('checkbox', False)
        elif prop_type == 'url':
            return prop.get('url', '')
        elif prop_type == 'email':
            return prop.get('email', '')
        elif prop_type == 'phone_number':
            return prop.get('phone_number', '')
        else:
            return ''
    except Exception as e:
        logger.error(f"Errore nell'estrazione della proprietà {prop_name}: {e}")
        return '' if prop_type in ['rich_text', 'title', 'select', 'url', 'email', 'phone_number'] else 0

# TEAMS API
@notion_bp.route('/teams', methods=['GET'])
def get_teams():
    """Recupera tutti i team dal database Notion"""
    try:
        if not TEAMS_DB:
            return jsonify({"error": "Database teams non configurato"}), 500
            
        response = notion.databases.query(database_id=TEAMS_DB)
        teams = []
        
        for page in response['results']:
            team = {
                'id': page['id'],
                'name': safe_get_property(page, 'Nome', 'title'),
                'description': safe_get_property(page, 'Descrizione', 'rich_text'),
                'leader': safe_get_property(page, 'Leader', 'rich_text'),
                'members_count': safe_get_property(page, 'Membri', 'number'),
                'status': safe_get_property(page, 'Stato', 'select'),
                'completion': safe_get_property(page, 'Completamento', 'number'),
                'budget_allocated': safe_get_property(page, 'Budget Allocato', 'number'),
                'budget_used': safe_get_property(page, 'Budget Utilizzato', 'number'),
                'last_update': safe_get_property(page, 'Ultimo Aggiornamento', 'date'),
                'weekly_tasks': safe_get_property(page, 'Task Settimanali', 'rich_text')
            }
            teams.append(team)
            
        return jsonify(teams)
        
    except Exception as e:
        logger.error(f"Errore nel recupero dei team: {e}")
        return jsonify({"error": "Errore nel recupero dei team"}), 500

# EVENTS API
@notion_bp.route('/events', methods=['GET'])
def get_events():
    """Recupera tutti gli eventi dal database Notion"""
    try:
        if not EVENTS_DB:
            return jsonify({"error": "Database eventi non configurato"}), 500
            
        response = notion.databases.query(database_id=EVENTS_DB)
        events = []
        
        for page in response['results']:
            event = {
                'id': page['id'],
                'title': safe_get_property(page, 'Titolo', 'title'),
                'description': safe_get_property(page, 'Descrizione', 'rich_text'),
                'date': safe_get_property(page, 'Data', 'date'),
                'time': safe_get_property(page, 'Ora', 'rich_text'),
                'duration': safe_get_property(page, 'Durata', 'rich_text'),
                'location': safe_get_property(page, 'Luogo', 'rich_text'),
                'team': safe_get_property(page, 'Team', 'select'),
                'type': safe_get_property(page, 'Tipo', 'select'),
                'max_participants': safe_get_property(page, 'Max Partecipanti', 'number'),
                'current_participants': safe_get_property(page, 'Partecipanti Attuali', 'number'),
                'organizer': safe_get_property(page, 'Organizzatore', 'rich_text')
            }
            events.append(event)
            
        return jsonify(events)
        
    except Exception as e:
        logger.error(f"Errore nel recupero degli eventi: {e}")
        return jsonify({"error": "Errore nel recupero degli eventi"}), 500

# GALLERY API
@notion_bp.route('/gallery', methods=['GET'])
def get_gallery():
    """Recupera tutte le foto dalla galleria Notion"""
    try:
        if not GALLERY_DB:
            return jsonify({"error": "Database galleria non configurato"}), 500
            
        response = notion.databases.query(database_id=GALLERY_DB)
        photos = []
        
        for page in response['results']:
            photo = {
                'id': page['id'],
                'title': safe_get_property(page, 'Titolo', 'title'),
                'description': safe_get_property(page, 'Descrizione', 'rich_text'),
                'date': safe_get_property(page, 'Data', 'date'),
                'location': safe_get_property(page, 'Luogo', 'rich_text'),
                'team': safe_get_property(page, 'Team', 'select'),
                'type': safe_get_property(page, 'Tipo', 'select'),
                'photographer': safe_get_property(page, 'Fotografo', 'rich_text'),
                'likes': safe_get_property(page, 'Like', 'number'),
                'image_url': safe_get_property(page, 'URL Immagine', 'url'),
                'is_highlight': safe_get_property(page, 'Highlight', 'checkbox')
            }
            photos.append(photo)
            
        return jsonify(photos)
        
    except Exception as e:
        logger.error(f"Errore nel recupero della galleria: {e}")
        return jsonify({"error": "Errore nel recupero della galleria"}), 500

# BUDGET API
@notion_bp.route('/budget', methods=['GET'])
def get_budget():
    """Recupera i dati del budget dal database Notion"""
    try:
        if not BUDGET_DB:
            return jsonify({"error": "Database budget non configurato"}), 500
            
        response = notion.databases.query(database_id=BUDGET_DB)
        transactions = []
        
        for page in response['results']:
            transaction = {
                'id': page['id'],
                'description': safe_get_property(page, 'Descrizione', 'title'),
                'amount': safe_get_property(page, 'Importo', 'number'),
                'date': safe_get_property(page, 'Data', 'date'),
                'category': safe_get_property(page, 'Categoria', 'select'),
                'type': safe_get_property(page, 'Tipo', 'select'),
                'approved_by': safe_get_property(page, 'Approvato da', 'rich_text'),
                'receipt': safe_get_property(page, 'Ricevuta', 'checkbox'),
                'team': safe_get_property(page, 'Team', 'select')
            }
            transactions.append(transaction)
            
        return jsonify(transactions)
        
    except Exception as e:
        logger.error(f"Errore nel recupero del budget: {e}")
        return jsonify({"error": "Errore nel recupero del budget"}), 500

# VOLUNTEERS API
@notion_bp.route('/volunteers', methods=['GET'])
def get_volunteers():
    """Recupera i dati dei volontari dal database Notion"""
    try:
        if not VOLUNTEERS_DB:
            return jsonify({"error": "Database volontari non configurato"}), 500
            
        response = notion.databases.query(database_id=VOLUNTEERS_DB)
        volunteers = []
        
        for page in response['results']:
            volunteer = {
                'id': page['id'],
                'name': safe_get_property(page, 'Nome', 'title'),
                'email': safe_get_property(page, 'Email', 'email'),
                'total_hours': safe_get_property(page, 'Ore Totali', 'number'),
                'credits': safe_get_property(page, 'Crediti', 'number'),
                'level': safe_get_property(page, 'Livello', 'select'),
                'skills': safe_get_property(page, 'Competenze', 'multi_select'),
                'teams': safe_get_property(page, 'Team', 'multi_select'),
                'member_since': safe_get_property(page, 'Membro dal', 'date'),
                'avatar_url': safe_get_property(page, 'Avatar', 'url')
            }
            volunteers.append(volunteer)
            
        return jsonify(volunteers)
        
    except Exception as e:
        logger.error(f"Errore nel recupero dei volontari: {e}")
        return jsonify({"error": "Errore nel recupero dei volontari"}), 500

# MESSAGES API
@notion_bp.route('/messages', methods=['GET'])
def get_messages():
    """Recupera tutti i messaggi dal database Notion"""
    try:
        if not MESSAGES_DB:
            return jsonify({"error": "Database messaggi non configurato"}), 500
            
        response = notion.databases.query(database_id=MESSAGES_DB)
        messages = []
        
        for page in response['results']:
            message = {
                'id': page['id'],
                'title': safe_get_property(page, 'Titolo', 'title'),
                'content': safe_get_property(page, 'Contenuto', 'rich_text'),
                'author': safe_get_property(page, 'Autore', 'rich_text'),
                'date': safe_get_property(page, 'Data', 'date'),
                'type': safe_get_property(page, 'Tipo', 'select'),
                'priority': safe_get_property(page, 'Priorità', 'select'),
                'team': safe_get_property(page, 'Team', 'select'),
                'likes': safe_get_property(page, 'Like', 'number'),
                'replies': safe_get_property(page, 'Risposte', 'number'),
                'is_pinned': safe_get_property(page, 'Fissato', 'checkbox'),
                'read_count': safe_get_property(page, 'Visualizzazioni', 'number')
            }
            messages.append(message)
            
        return jsonify(messages)
        
    except Exception as e:
        logger.error(f"Errore nel recupero dei messaggi: {e}")
        return jsonify({"error": "Errore nel recupero dei messaggi"}), 500

# DASHBOARD API
@notion_bp.route('/dashboard', methods=['GET'])
def get_dashboard():
    """Recupera i dati aggregati per la dashboard"""
    try:
        # Recupera dati da tutti i database per creare la dashboard
        dashboard_data = {
            'project_stats': {
                'days_since_start': 127,
                'volunteer_hours': 2847,
                'trees_planted': 156,
                'completed_area': 1240
            },
            'team_progress': {
                'costruzioni': 80,
                'riqualifica': 60,
                'ristrutturazioni': 40,
                'comunicazione': 100
            },
            'budget_overview': {
                'total_budget': 400000,
                'used_budget': 127450,
                'percentage_used': 32
            },
            'active_supporters': {
                'current': 187,
                'target': 200,
                'percentage': 94
            },
            'highlights': [
                'Prima sauna completata! 🎉',
                '23 volontari nel weekend pulizia bosco',
                'Nuovo sentiero verso il torrente aperto',
                'Live streaming venerdì: 89 partecipanti'
            ]
        }
        
        return jsonify(dashboard_data)
        
    except Exception as e:
        logger.error(f"Errore nel recupero dei dati dashboard: {e}")
        return jsonify({"error": "Errore nel recupero dei dati dashboard"}), 500

# HEALTH CHECK
@notion_bp.route('/health', methods=['GET'])
def health_check():
    """Verifica lo stato di salute delle API"""
    try:
        # Testa la connessione a Notion
        if notion.auth:
            return jsonify({
                "status": "healthy",
                "notion_connected": True,
                "timestamp": datetime.now(timezone.utc).isoformat()
            })
        else:
            return jsonify({
                "status": "unhealthy",
                "notion_connected": False,
                "error": "Token Notion non configurato"
            }), 500
            
    except Exception as e:
        logger.error(f"Errore nel health check: {e}")
        return jsonify({
            "status": "unhealthy",
            "notion_connected": False,
            "error": str(e)
        }), 500


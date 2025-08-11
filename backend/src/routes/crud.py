from flask import Blueprint, request, jsonify
import os
import requests
from datetime import datetime
import uuid

crud_bp = Blueprint('crud', __name__)

NOTION_TOKEN = os.getenv('NOTION_TOKEN')
NOTION_API_BASE = 'https://api.notion.com/v1'

headers = {
    'Authorization': f'Bearer {NOTION_TOKEN}',
    'Content-Type': 'application/json',
    'Notion-Version': '2022-06-28'
}

# Database IDs
DB_IDS = {
    'teams': os.getenv('NOTION_DATABASE_TEAMS'),
    'events': os.getenv('NOTION_DATABASE_EVENTS'),
    'gallery': os.getenv('NOTION_DATABASE_GALLERY'),
    'budget': os.getenv('NOTION_DATABASE_BUDGET'),
    'volunteers': os.getenv('NOTION_DATABASE_VOLUNTEERS'),
    'messages': os.getenv('NOTION_DATABASE_MESSAGES'),
    'users': os.getenv('NOTION_DATABASE_USERS')
}

def create_notion_page(database_id, properties):
    """Crea una nuova pagina in un database Notion"""
    url = f"{NOTION_API_BASE}/pages"
    data = {
        "parent": {"database_id": database_id},
        "properties": properties
    }
    
    response = requests.post(url, headers=headers, json=data)
    return response.json()

def update_notion_page(page_id, properties):
    """Aggiorna una pagina esistente in Notion"""
    url = f"{NOTION_API_BASE}/pages/{page_id}"
    data = {"properties": properties}
    
    response = requests.patch(url, headers=headers, json=data)
    return response.json()

def delete_notion_page(page_id):
    """Elimina una pagina da Notion (archivio)"""
    url = f"{NOTION_API_BASE}/pages/{page_id}"
    data = {"archived": True}
    
    response = requests.patch(url, headers=headers, json=data)
    return response.json()

# TEAMS CRUD
@crud_bp.route('/teams', methods=['POST'])
def create_team():
    try:
        data = request.json
        properties = {
            "Nome": {"title": [{"text": {"content": data.get('nome', '')}}]},
            "Leader": {"rich_text": [{"text": {"content": data.get('leader', '')}}]},
            "Membri": {"number": data.get('membri', 0)},
            "Progresso": {"number": data.get('progresso', 0)},
            "Budget Utilizzato": {"number": data.get('budget_utilizzato', 0)},
            "Budget Totale": {"number": data.get('budget_totale', 0)},
            "Stato": {"select": {"name": data.get('stato', 'Attivo')}},
            "Attività Settimana": {"rich_text": [{"text": {"content": data.get('attivita', '')}}]}
        }
        
        result = create_notion_page(DB_IDS['teams'], properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@crud_bp.route('/teams/<page_id>', methods=['PUT'])
def update_team(page_id):
    try:
        data = request.json
        properties = {}
        
        if 'nome' in data:
            properties["Nome"] = {"title": [{"text": {"content": data['nome']}}]}
        if 'leader' in data:
            properties["Leader"] = {"rich_text": [{"text": {"content": data['leader']}}]}
        if 'membri' in data:
            properties["Membri"] = {"number": data['membri']}
        if 'progresso' in data:
            properties["Progresso"] = {"number": data['progresso']}
        if 'budget_utilizzato' in data:
            properties["Budget Utilizzato"] = {"number": data['budget_utilizzato']}
        if 'budget_totale' in data:
            properties["Budget Totale"] = {"number": data['budget_totale']}
        if 'stato' in data:
            properties["Stato"] = {"select": {"name": data['stato']}}
        if 'attivita' in data:
            properties["Attività Settimana"] = {"rich_text": [{"text": {"content": data['attivita']}}]}
        
        result = update_notion_page(page_id, properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# EVENTS CRUD
@crud_bp.route('/events', methods=['POST'])
def create_event():
    try:
        data = request.json
        properties = {
            "Titolo": {"title": [{"text": {"content": data.get('titolo', '')}}]},
            "Data": {"date": {"start": data.get('data', '')}},
            "Tipo": {"select": {"name": data.get('tipo', 'Evento')}},
            "Descrizione": {"rich_text": [{"text": {"content": data.get('descrizione', '')}}]},
            "Team": {"rich_text": [{"text": {"content": data.get('team', '')}}]},
            "Partecipanti": {"number": data.get('partecipanti', 0)}
        }
        
        result = create_notion_page(DB_IDS['events'], properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@crud_bp.route('/events/<page_id>', methods=['PUT'])
def update_event(page_id):
    try:
        data = request.json
        properties = {}
        
        if 'titolo' in data:
            properties["Titolo"] = {"title": [{"text": {"content": data['titolo']}}]}
        if 'data' in data:
            properties["Data"] = {"date": {"start": data['data']}}
        if 'tipo' in data:
            properties["Tipo"] = {"select": {"name": data['tipo']}}
        if 'descrizione' in data:
            properties["Descrizione"] = {"rich_text": [{"text": {"content": data['descrizione']}}]}
        if 'team' in data:
            properties["Team"] = {"rich_text": [{"text": {"content": data['team']}}]}
        if 'partecipanti' in data:
            properties["Partecipanti"] = {"number": data['partecipanti']}
        
        result = update_notion_page(page_id, properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# GALLERY CRUD
@crud_bp.route('/gallery', methods=['POST'])
def create_gallery_item():
    try:
        data = request.json
        properties = {
            "Titolo": {"title": [{"text": {"content": data.get('titolo', '')}}]},
            "Descrizione": {"rich_text": [{"text": {"content": data.get('descrizione', '')}}]},
            "Data": {"date": {"start": data.get('data', datetime.now().isoformat())}},
            "Team": {"rich_text": [{"text": {"content": data.get('team', '')}}]},
            "Tag": {"rich_text": [{"text": {"content": data.get('tag', '')}}]}
        }
        
        result = create_notion_page(DB_IDS['gallery'], properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# BUDGET CRUD
@crud_bp.route('/budget', methods=['POST'])
def create_budget_item():
    try:
        data = request.json
        properties = {
            "Descrizione": {"title": [{"text": {"content": data.get('descrizione', '')}}]},
            "Importo": {"number": data.get('importo', 0)},
            "Tipo": {"select": {"name": data.get('tipo', 'Spesa')}},
            "Categoria": {"select": {"name": data.get('categoria', 'Generale')}},
            "Team": {"rich_text": [{"text": {"content": data.get('team', '')}}]},
            "Data": {"date": {"start": data.get('data', datetime.now().isoformat())}},
            "Approvato da": {"rich_text": [{"text": {"content": data.get('approvato_da', '')}}]}
        }
        
        result = create_notion_page(DB_IDS['budget'], properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# VOLUNTEERS CRUD
@crud_bp.route('/volunteers', methods=['POST'])
def create_volunteer():
    try:
        data = request.json
        properties = {
            "Nome": {"title": [{"text": {"content": data.get('nome', '')}}]},
            "Email": {"email": data.get('email', '')},
            "Crediti": {"number": data.get('crediti', 0)},
            "Livello": {"select": {"name": data.get('livello', 'Volontario')}},
            "Ore Totali": {"number": data.get('ore_totali', 0)},
            "Team": {"rich_text": [{"text": {"content": data.get('team', '')}}]},
            "Badge": {"rich_text": [{"text": {"content": data.get('badge', '')}}]},
            "Data Iscrizione": {"date": {"start": data.get('data_iscrizione', datetime.now().isoformat())}}
        }
        
        result = create_notion_page(DB_IDS['volunteers'], properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@crud_bp.route('/volunteers/<page_id>', methods=['PUT'])
def update_volunteer(page_id):
    try:
        data = request.json
        properties = {}
        
        if 'crediti' in data:
            properties["Crediti"] = {"number": data['crediti']}
        if 'ore_totali' in data:
            properties["Ore Totali"] = {"number": data['ore_totali']}
        if 'livello' in data:
            properties["Livello"] = {"select": {"name": data['livello']}}
        if 'badge' in data:
            properties["Badge"] = {"rich_text": [{"text": {"content": data['badge']}}]}
        
        result = update_notion_page(page_id, properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# MESSAGES CRUD
@crud_bp.route('/messages', methods=['POST'])
def create_message():
    try:
        data = request.json
        properties = {
            "Messaggio": {"title": [{"text": {"content": data.get('messaggio', '')}}]},
            "Contenuto": {"rich_text": [{"text": {"content": data.get('contenuto', '')}}]},
            "Autore": {"rich_text": [{"text": {"content": data.get('autore', '')}}]},
            "Data": {"date": {"start": data.get('data', datetime.now().isoformat())}},
            "Tipo": {"select": {"name": data.get('tipo', 'Informazione')}},
            "Priorità": {"select": {"name": data.get('priorita', 'Media')}},
            "Team": {"rich_text": [{"text": {"content": data.get('team', '')}}]}
        }
        
        result = create_notion_page(DB_IDS['messages'], properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# USERS CRUD
@crud_bp.route('/users', methods=['POST'])
def create_user():
    try:
        data = request.json
        properties = {
            "Nome": {"title": [{"text": {"content": data.get('nome', '')}}]},
            "Email": {"email": data.get('email', '')},
            "Ruolo": {"select": {"name": data.get('ruolo', 'Volontario')}},
            "Team": {"rich_text": [{"text": {"content": data.get('team', '')}}]},
            "Crediti": {"number": data.get('crediti', 0)},
            "Data Iscrizione": {"date": {"start": data.get('data_iscrizione', datetime.now().isoformat())}},
            "Stato": {"select": {"name": data.get('stato', 'Attivo')}}
        }
        
        result = create_notion_page(DB_IDS['users'], properties)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# DELETE OPERATIONS
@crud_bp.route('/<entity>/<page_id>', methods=['DELETE'])
def delete_item(entity, page_id):
    try:
        result = delete_notion_page(page_id)
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# FILE UPLOAD
@crud_bp.route('/upload', methods=['POST'])
def upload_file():
    try:
        if 'file' not in request.files:
            return jsonify({"error": "Nessun file fornito"}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({"error": "Nessun file selezionato"}), 400
        
        # Genera un nome file unico
        file_extension = file.filename.rsplit('.', 1)[1].lower()
        unique_filename = f"{uuid.uuid4()}.{file_extension}"
        
        # Salva il file nella directory uploads
        upload_dir = '/home/ubuntu/tam-backend/uploads'
        os.makedirs(upload_dir, exist_ok=True)
        file_path = os.path.join(upload_dir, unique_filename)
        file.save(file_path)
        
        # Restituisci l'URL del file
        file_url = f"/uploads/{unique_filename}"
        return jsonify({"success": True, "file_url": file_url, "filename": unique_filename})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


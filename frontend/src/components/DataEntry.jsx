import React, { useState } from 'react';
import { Plus, Edit, Trash2, Upload, Save, X } from 'lucide-react';

const DataEntry = () => {
  const [activeTab, setActiveTab] = useState('teams');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [uploadedFile, setUploadedFile] = useState(null);

  const tabs = [
    { id: 'teams', label: 'Team', icon: '👥' },
    { id: 'events', label: 'Eventi', icon: '📅' },
    { id: 'gallery', label: 'Galleria', icon: '📸' },
    { id: 'budget', label: 'Budget', icon: '💰' },
    { id: 'volunteers', label: 'Volontari', icon: '🤝' },
    { id: 'messages', label: 'Messaggi', icon: '💬' },
    { id: 'users', label: 'Utenti', icon: '👤' }
  ];

  const formFields = {
    teams: [
      { name: 'nome', label: 'Nome Team', type: 'text', required: true },
      { name: 'leader', label: 'Leader', type: 'text', required: true },
      { name: 'membri', label: 'Numero Membri', type: 'number', required: true },
      { name: 'progresso', label: 'Progresso (%)', type: 'number', min: 0, max: 100 },
      { name: 'budget_utilizzato', label: 'Budget Utilizzato (€)', type: 'number' },
      { name: 'budget_totale', label: 'Budget Totale (€)', type: 'number' },
      { name: 'stato', label: 'Stato', type: 'select', options: ['Attivo', 'In Pausa', 'Completato'] },
      { name: 'attivita', label: 'Attività della Settimana', type: 'textarea' }
    ],
    events: [
      { name: 'titolo', label: 'Titolo Evento', type: 'text', required: true },
      { name: 'data', label: 'Data', type: 'datetime-local', required: true },
      { name: 'tipo', label: 'Tipo', type: 'select', options: ['Workshop', 'Assemblea', 'Lavoro', 'Celebrazione', 'Formazione'] },
      { name: 'descrizione', label: 'Descrizione', type: 'textarea', required: true },
      { name: 'team', label: 'Team Organizzatore', type: 'text' },
      { name: 'partecipanti', label: 'Numero Partecipanti', type: 'number' }
    ],
    gallery: [
      { name: 'titolo', label: 'Titolo', type: 'text', required: true },
      { name: 'descrizione', label: 'Descrizione', type: 'textarea', required: true },
      { name: 'data', label: 'Data', type: 'date' },
      { name: 'team', label: 'Team', type: 'text' },
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'file', label: 'Foto', type: 'file', accept: 'image/*' }
    ],
    budget: [
      { name: 'descrizione', label: 'Descrizione', type: 'text', required: true },
      { name: 'importo', label: 'Importo (€)', type: 'number', required: true },
      { name: 'tipo', label: 'Tipo', type: 'select', options: ['Entrata', 'Spesa'], required: true },
      { name: 'categoria', label: 'Categoria', type: 'select', options: ['Costruzioni', 'Ristrutturazioni', 'Riqualifica Bosco', 'Comunicazione', 'Generale'] },
      { name: 'team', label: 'Team', type: 'text' },
      { name: 'data', label: 'Data', type: 'date' },
      { name: 'approvato_da', label: 'Approvato da', type: 'text' }
    ],
    volunteers: [
      { name: 'nome', label: 'Nome Completo', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'crediti', label: 'Crediti', type: 'number', min: 0 },
      { name: 'livello', label: 'Livello', type: 'select', options: ['Volontario', 'Collaboratore', 'Coordinatore', 'Custode'] },
      { name: 'ore_totali', label: 'Ore Totali', type: 'number', min: 0 },
      { name: 'team', label: 'Team Principale', type: 'text' },
      { name: 'badge', label: 'Badge Ottenuti', type: 'text' },
      { name: 'data_iscrizione', label: 'Data Iscrizione', type: 'date' }
    ],
    messages: [
      { name: 'messaggio', label: 'Titolo Messaggio', type: 'text', required: true },
      { name: 'contenuto', label: 'Contenuto', type: 'textarea', required: true },
      { name: 'autore', label: 'Autore', type: 'text', required: true },
      { name: 'data', label: 'Data', type: 'datetime-local' },
      { name: 'tipo', label: 'Tipo', type: 'select', options: ['Informazione', 'Annuncio', 'Promemoria', 'Urgente'] },
      { name: 'priorita', label: 'Priorità', type: 'select', options: ['Bassa', 'Media', 'Alta'] },
      { name: 'team', label: 'Team Destinatario', type: 'text' }
    ],
    users: [
      { name: 'nome', label: 'Nome Completo', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'ruolo', label: 'Ruolo', type: 'select', options: ['Volontario', 'Collaboratore', 'Coordinatore', 'Custode della Visione', 'Tessitore di Immagini', 'Ponte tra i Mondi', 'Guardiano della Forma', 'Custode del Luogo', 'Tessitore di Esperienze'] },
      { name: 'team', label: 'Team Principale', type: 'text' },
      { name: 'crediti', label: 'Crediti', type: 'number', min: 0 },
      { name: 'data_iscrizione', label: 'Data Iscrizione', type: 'date' },
      { name: 'stato', label: 'Stato', type: 'select', options: ['Attivo', 'Inattivo', 'Sospeso'] }
    ]
  };

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setUploadedFile(files[0]);
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleFileUpload = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await fetch('/api/crud/upload', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      return result.file_url;
    } catch (error) {
      console.error('Errore upload file:', error);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    let submitData = { ...formData };
    
    // Upload file se presente
    if (uploadedFile) {
      const fileUrl = await handleFileUpload(uploadedFile);
      if (fileUrl) {
        submitData.file_url = fileUrl;
      }
    }

    try {
      const url = editingItem 
        ? `/api/crud/${activeTab}/${editingItem.id}`
        : `/api/crud/${activeTab}`;
      
      const method = editingItem ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      });

      const result = await response.json();
      
      if (result.success) {
        alert(editingItem ? 'Elemento aggiornato con successo!' : 'Elemento creato con successo!');
        setShowForm(false);
        setEditingItem(null);
        setFormData({});
        setUploadedFile(null);
        // Ricarica la pagina per vedere i nuovi dati
        window.location.reload();
      } else {
        alert('Errore: ' + result.error);
      }
    } catch (error) {
      console.error('Errore:', error);
      alert('Errore durante il salvataggio');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowForm(true);
  };

  const handleDelete = async (itemId) => {
    if (!confirm('Sei sicuro di voler eliminare questo elemento?')) return;
    
    try {
      const response = await fetch(`/api/crud/${activeTab}/${itemId}`, {
        method: 'DELETE'
      });
      
      const result = await response.json();
      
      if (result.success) {
        alert('Elemento eliminato con successo!');
        window.location.reload();
      } else {
        alert('Errore: ' + result.error);
      }
    } catch (error) {
      console.error('Errore:', error);
      alert('Errore durante la eliminazione');
    }
  };

  const renderForm = () => {
    const fields = formFields[activeTab] || [];
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">
              {editingItem ? 'Modifica' : 'Aggiungi'} {tabs.find(t => t.id === activeTab)?.label}
            </h3>
            <button
              onClick={() => {
                setShowForm(false);
                setEditingItem(null);
                setFormData({});
                setUploadedFile(null);
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(field => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </label>
                
                {field.type === 'select' ? (
                  <select
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleInputChange}
                    required={field.required}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Seleziona...</option>
                    {field.options?.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleInputChange}
                    required={field.required}
                    rows={3}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                ) : field.type === 'file' ? (
                  <input
                    type="file"
                    name={field.name}
                    onChange={handleInputChange}
                    accept={field.accept}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleInputChange}
                    required={field.required}
                    min={field.min}
                    max={field.max}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                )}
              </div>
            ))}
            
            <div className="flex gap-2 pt-4">
              <button
                type="submit"
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
              >
                <Save size={16} />
                {editingItem ? 'Aggiorna' : 'Salva'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingItem(null);
                  setFormData({});
                  setUploadedFile(null);
                }}
                className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
              >
                <X size={16} />
                Annulla
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Gestione Dati TAM</h1>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              <Plus size={16} />
              Aggiungi {tabs.find(t => t.id === activeTab)?.label}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">
                {tabs.find(t => t.id === activeTab)?.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Gestione {tabs.find(t => t.id === activeTab)?.label}
              </h3>
              <p className="text-gray-600 mb-6">
                Aggiungi, modifica o elimina elementi per {tabs.find(t => t.id === activeTab)?.label.toLowerCase()}.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 mx-auto"
              >
                <Plus size={20} />
                Aggiungi Nuovo {tabs.find(t => t.id === activeTab)?.label}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showForm && renderForm()}
    </div>
  );
};

export default DataEntry;


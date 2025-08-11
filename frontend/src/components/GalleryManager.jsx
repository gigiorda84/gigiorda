import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Calendar, Tag, User } from 'lucide-react';
import ImageUpload from './ImageUpload';

const GalleryManager = () => {
  const [photos, setPhotos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState(null);
  const [formData, setFormData] = useState({
    titolo: '',
    descrizione: '',
    data: new Date().toISOString().split('T')[0],
    team: '',
    tag: '',
    file_url: null
  });

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    try {
      const response = await fetch('/api/notion/gallery');
      const data = await response.json();
      setPhotos(data.results || []);
    } catch (error) {
      console.error('Errore caricamento foto:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (fileUrl, fileName) => {
    setFormData(prev => ({
      ...prev,
      file_url: fileUrl
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.file_url && !editingPhoto) {
      alert('Per favore carica un\\'immagine');
      return;
    }

    try {
      const url = editingPhoto 
        ? `/api/crud/gallery/${editingPhoto.id}`
        : '/api/crud/gallery';
      
      const method = editingPhoto ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (result.success) {
        alert(editingPhoto ? 'Foto aggiornata con successo!' : 'Foto aggiunta con successo!');
        setShowForm(false);
        setEditingPhoto(null);
        setFormData({
          titolo: '',
          descrizione: '',
          data: new Date().toISOString().split('T')[0],
          team: '',
          tag: '',
          file_url: null
        });
        loadPhotos();
      } else {
        alert('Errore: ' + result.error);
      }
    } catch (error) {
      console.error('Errore:', error);
      alert('Errore durante il salvataggio');
    }
  };

  const handleEdit = (photo) => {
    setEditingPhoto(photo);
    setFormData({
      titolo: photo.properties?.Titolo?.title?.[0]?.text?.content || '',
      descrizione: photo.properties?.Descrizione?.rich_text?.[0]?.text?.content || '',
      data: photo.properties?.Data?.date?.start || new Date().toISOString().split('T')[0],
      team: photo.properties?.Team?.rich_text?.[0]?.text?.content || '',
      tag: photo.properties?.Tag?.rich_text?.[0]?.text?.content || '',
      file_url: photo.properties?.['File URL']?.rich_text?.[0]?.text?.content || null
    });
    setShowForm(true);
  };

  const handleDelete = async (photoId) => {
    if (!confirm('Sei sicuro di voler eliminare questa foto?')) return;
    
    try {
      const response = await fetch(`/api/crud/gallery/${photoId}`, {
        method: 'DELETE'
      });
      
      const result = await response.json();
      
      if (result.success) {
        alert('Foto eliminata con successo!');
        loadPhotos();
      } else {
        alert('Errore: ' + result.error);
      }
    } catch (error) {
      console.error('Errore:', error);
      alert('Errore durante l\\'eliminazione');
    }
  };

  const renderForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">
            {editingPhoto ? 'Modifica Foto' : 'Aggiungi Foto'}
          </h3>
          <button
            onClick={() => {
              setShowForm(false);
              setEditingPhoto(null);
              setFormData({
                titolo: '',
                descrizione: '',
                data: new Date().toISOString().split('T')[0],
                team: '',
                tag: '',
                file_url: null
              });
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <ImageUpload
            onImageUpload={handleImageUpload}
            currentImage={formData.file_url}
            label="Foto"
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Titolo *
            </label>
            <input
              type="text"
              name="titolo"
              value={formData.titolo}
              onChange={handleInputChange}
              required
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descrizione *
            </label>
            <textarea
              name="descrizione"
              value={formData.descrizione}
              onChange={handleInputChange}
              required
              rows={3}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data
              </label>
              <input
                type="date"
                name="data"
                value={formData.data}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Team
              </label>
              <input
                type="text"
                name="team"
                value={formData.team}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tag
              </label>
              <input
                type="text"
                name="tag"
                value={formData.tag}
                onChange={handleInputChange}
                placeholder="es: costruzioni, evento"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              {editingPhoto ? 'Aggiorna' : 'Salva'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingPhoto(null);
              }}
              className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
            >
              Annulla
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Gestione Galleria</h1>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              <Plus size={16} />
              Aggiungi Foto
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {photos.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📸</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nessuna foto nella galleria
            </h3>
            <p className="text-gray-600 mb-6">
              Inizia ad aggiungere foto per documentare il progresso del TAM.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 mx-auto"
            >
              <Plus size={20} />
              Aggiungi Prima Foto
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo) => (
              <div key={photo.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                  {photo.properties?.['File URL']?.rich_text?.[0]?.text?.content ? (
                    <img
                      src={photo.properties['File URL'].rich_text[0].text.content}
                      alt={photo.properties?.Titolo?.title?.[0]?.text?.content || 'Foto'}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400">Nessuna immagine</span>
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">
                    {photo.properties?.Titolo?.title?.[0]?.text?.content || 'Senza titolo'}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {photo.properties?.Descrizione?.rich_text?.[0]?.text?.content || 'Nessuna descrizione'}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    {photo.properties?.Data?.date?.start && (
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(photo.properties.Data.date.start).toLocaleDateString('it-IT')}
                      </div>
                    )}
                    
                    {photo.properties?.Team?.rich_text?.[0]?.text?.content && (
                      <div className="flex items-center gap-1">
                        <User size={12} />
                        {photo.properties.Team.rich_text[0].text.content}
                      </div>
                    )}
                    
                    {photo.properties?.Tag?.rich_text?.[0]?.text?.content && (
                      <div className="flex items-center gap-1">
                        <Tag size={12} />
                        {photo.properties.Tag.rich_text[0].text.content}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(photo)}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm"
                    >
                      <Edit size={14} />
                      Modifica
                    </button>
                    <button
                      onClick={() => handleDelete(photo.id)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm"
                    >
                      <Trash2 size={14} />
                      Elimina
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && renderForm()}
    </div>
  );
};

export default GalleryManager;


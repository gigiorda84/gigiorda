import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const EventForm = ({ isOpen, onClose, editingEvent = null, onSave }) => {
  const [formData, setFormData] = useState({
    titolo: editingEvent?.titolo || '',
    data: editingEvent?.data || '',
    tipo: editingEvent?.tipo || '',
    descrizione: editingEvent?.descrizione || '',
    team: editingEvent?.team || '',
    partecipanti: editingEvent?.partecipanti || ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingEvent 
        ? `/api/crud/events/${editingEvent.id}`
        : `/api/crud/events`;
      
      const method = editingEvent ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (result.success) {
        alert(editingEvent ? 'Evento aggiornato con successo!' : 'Evento creato con successo!');
        onSave();
        onClose();
        setFormData({
          titolo: '',
          data: '',
          tipo: '',
          descrizione: '',
          team: '',
          partecipanti: ''
        });
      } else {
        alert('Errore: ' + result.error);
      }
    } catch (error) {
      console.error('Errore:', error);
      alert('Errore durante il salvataggio');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">
            {editingEvent ? 'Modifica Evento' : 'Aggiungi Nuovo Evento'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="titolo">Titolo Evento *</Label>
            <Input
              id="titolo"
              name="titolo"
              value={formData.titolo}
              onChange={handleInputChange}
              required
              placeholder="Es. Workshop Permacultura"
            />
          </div>

          <div>
            <Label htmlFor="data">Data e Ora *</Label>
            <Input
              id="data"
              name="data"
              type="datetime-local"
              value={formData.data}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="tipo">Tipo Evento</Label>
            <Select value={formData.tipo} onValueChange={(value) => handleSelectChange('tipo', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleziona tipo..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Workshop">Workshop</SelectItem>
                <SelectItem value="Assemblea">Assemblea</SelectItem>
                <SelectItem value="Lavoro">Lavoro</SelectItem>
                <SelectItem value="Celebrazione">Celebrazione</SelectItem>
                <SelectItem value="Formazione">Formazione</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="descrizione">Descrizione *</Label>
            <Textarea
              id="descrizione"
              name="descrizione"
              value={formData.descrizione}
              onChange={handleInputChange}
              required
              rows={3}
              placeholder="Descrivi l'evento..."
            />
          </div>

          <div>
            <Label htmlFor="team">Team Organizzatore</Label>
            <Input
              id="team"
              name="team"
              value={formData.team}
              onChange={handleInputChange}
              placeholder="Nome del team organizzatore"
            />
          </div>

          <div>
            <Label htmlFor="partecipanti">Numero Partecipanti</Label>
            <Input
              id="partecipanti"
              name="partecipanti"
              type="number"
              value={formData.partecipanti}
              onChange={handleInputChange}
              min="0"
              placeholder="Numero previsto di partecipanti"
            />
          </div>
          
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex items-center gap-2">
              <Save size={16} />
              {editingEvent ? 'Aggiorna' : 'Salva'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex items-center gap-2"
            >
              <X size={16} />
              Annulla
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventForm;


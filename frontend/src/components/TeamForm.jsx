import React, { useState } from 'react';
import { X, Save, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const TeamForm = ({ isOpen, onClose, editingTeam = null, onSave }) => {
  const [formData, setFormData] = useState({
    nome: editingTeam?.nome || '',
    leader: editingTeam?.leader || '',
    membri: editingTeam?.membri || '',
    progresso: editingTeam?.progresso || '',
    budget_utilizzato: editingTeam?.budget_utilizzato || '',
    budget_totale: editingTeam?.budget_totale || '',
    stato: editingTeam?.stato || '',
    attivita: editingTeam?.attivita || ''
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
      const url = editingTeam 
        ? `/api/crud/teams/${editingTeam.id}`
        : `/api/crud/teams`;
      
      const method = editingTeam ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (result.success) {
        alert(editingTeam ? 'Team aggiornato con successo!' : 'Team creato con successo!');
        onSave();
        onClose();
        setFormData({
          nome: '',
          leader: '',
          membri: '',
          progresso: '',
          budget_utilizzato: '',
          budget_totale: '',
          stato: '',
          attivita: ''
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
            {editingTeam ? 'Modifica Team' : 'Aggiungi Nuovo Team'}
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
            <Label htmlFor="nome">Nome Team *</Label>
            <Input
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleInputChange}
              required
              placeholder="Es. Team Costruzioni"
            />
          </div>

          <div>
            <Label htmlFor="leader">Leader *</Label>
            <Input
              id="leader"
              name="leader"
              value={formData.leader}
              onChange={handleInputChange}
              required
              placeholder="Nome del leader del team"
            />
          </div>

          <div>
            <Label htmlFor="membri">Numero Membri *</Label>
            <Input
              id="membri"
              name="membri"
              type="number"
              value={formData.membri}
              onChange={handleInputChange}
              required
              min="1"
              placeholder="Numero di membri del team"
            />
          </div>

          <div>
            <Label htmlFor="progresso">Progresso (%)</Label>
            <Input
              id="progresso"
              name="progresso"
              type="number"
              value={formData.progresso}
              onChange={handleInputChange}
              min="0"
              max="100"
              placeholder="Percentuale di completamento"
            />
          </div>

          <div>
            <Label htmlFor="budget_utilizzato">Budget Utilizzato (€)</Label>
            <Input
              id="budget_utilizzato"
              name="budget_utilizzato"
              type="number"
              value={formData.budget_utilizzato}
              onChange={handleInputChange}
              min="0"
              placeholder="Budget già utilizzato"
            />
          </div>

          <div>
            <Label htmlFor="budget_totale">Budget Totale (€)</Label>
            <Input
              id="budget_totale"
              name="budget_totale"
              type="number"
              value={formData.budget_totale}
              onChange={handleInputChange}
              min="0"
              placeholder="Budget totale assegnato"
            />
          </div>

          <div>
            <Label htmlFor="stato">Stato</Label>
            <Select value={formData.stato} onValueChange={(value) => handleSelectChange('stato', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleziona stato..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Attivo">Attivo</SelectItem>
                <SelectItem value="In Pausa">In Pausa</SelectItem>
                <SelectItem value="Completato">Completato</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="attivita">Attività della Settimana</Label>
            <Textarea
              id="attivita"
              name="attivita"
              value={formData.attivita}
              onChange={handleInputChange}
              rows={3}
              placeholder="Descrivi le attività principali di questa settimana..."
            />
          </div>
          
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex items-center gap-2">
              <Save size={16} />
              {editingTeam ? 'Aggiorna' : 'Salva'}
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

export default TeamForm;


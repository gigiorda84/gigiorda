import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Users, Euro, Calendar, CheckCircle, Clock, AlertCircle, Plus, Edit, Trash2 } from 'lucide-react'
import TeamForm from './TeamForm'

const Teams = () => {
  const [teams, setTeams] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingTeam, setEditingTeam] = useState(null)
  const [loading, setLoading] = useState(true)
  // Caricamento dati da API
  useEffect(() => {
    loadTeams()
  }, [])

  const loadTeams = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/notion/teams')
      const data = await response.json()
      if (data.success) {
        setTeams(data.teams || [])
      } else {
        console.error('Errore caricamento teams:', data.error)
        // Fallback ai dati di esempio
        setTeams(getExampleTeams())
      }
    } catch (error) {
      console.error('Errore:', error)
      // Fallback ai dati di esempio
      setTeams(getExampleTeams())
    } finally {
      setLoading(false)
    }
  }

  const getExampleTeams = () => [
    {
      id: 1,
      name: 'Team Riqualifica Bosco',
      leader: 'Marco Verdi',
      leaderAvatar: '/api/placeholder/40/40',
      members: 23,
      progress: 67,
      budget: 15000,
      budgetUsed: 12450,
      status: 'active',
      description: 'Riqualificazione ambientale e piantumazione',
      weeklyTasks: [
        { task: 'Pulizia sentiero nord', completed: true },
        { task: 'Piantumazione 30 alberi', completed: true },
        { task: 'Setup area compostaggio', completed: false },
        { task: 'Installazione cartelli', completed: false }
      ],
      lastUpdate: '2 ore fa'
    },
    {
      id: 2,
      name: 'Team Costruzioni',
      leader: 'Anna Bianchi',
      leaderAvatar: '/api/placeholder/40/40',
      members: 18,
      progress: 80,
      budget: 180000,
      budgetUsed: 144000,
      status: 'active',
      description: 'Costruzione strutture e infrastrutture',
      weeklyTasks: [
        { task: 'Fondamenta sauna', completed: true },
        { task: 'Assemblaggio strutture', completed: true },
        { task: 'Installazione ponte', completed: false },
        { task: 'Controllo sicurezza', completed: false }
      ],
      lastUpdate: '1 ora fa'
    },
    {
      id: 3,
      name: 'Team Ristrutturazioni',
      leader: 'Giuseppe Verde',
      leaderAvatar: '/api/placeholder/40/40',
      members: 15,
      progress: 40,
      budget: 150000,
      budgetUsed: 60000,
      status: 'active',
      description: 'Ristrutturazione edifici storici',
      weeklyTasks: [
        { task: 'Elettricista magazzini', completed: true },
        { task: 'Controllo avanzamento', completed: false },
        { task: 'Riparazione tetto', completed: false },
        { task: 'Isolamento termico', completed: false }
      ],
      lastUpdate: '3 ore fa'
    },
    {
      id: 4,
      name: 'Team Comunicazione',
      leader: 'Laura Neri',
      leaderAvatar: '/api/placeholder/40/40',
      members: 8,
      progress: 100,
      budget: 25000,
      budgetUsed: 22000,
      status: 'completed',
      description: 'Comunicazione e marketing del progetto',
      weeklyTasks: [
        { task: 'Video settimanale', completed: true },
        { task: 'Social media update', completed: true },
        { task: 'Newsletter mensile', completed: true },
        { task: 'Live streaming', completed: true }
      ],
      lastUpdate: '30 minuti fa'
    }
  ]

  const handleAddTeam = () => {
    setEditingTeam(null)
    setShowForm(true)
  }

  const handleEditTeam = (team) => {
    setEditingTeam(team)
    setShowForm(true)
  }

  const handleDeleteTeam = async (teamId) => {
    if (!confirm('Sei sicuro di voler eliminare questo team?')) return
    
    try {
      const response = await fetch(`/api/crud/teams/${teamId}`, {
        method: 'DELETE'
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert('Team eliminato con successo!')
        loadTeams() // Ricarica la lista
      } else {
        alert('Errore: ' + result.error)
      }
    } catch (error) {
      console.error('Errore:', error)
      alert('Errore durante l\'eliminazione')
    }
  }

  const handleSaveTeam = () => {
    loadTeams() // Ricarica la lista dopo il salvataggio
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'completed': return 'bg-blue-500'
      case 'paused': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Attivo'
      case 'completed': return 'Completato'
      case 'paused': return 'In Pausa'
      default: return 'Sconosciuto'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">I Miei Team</h1>
        <p className="text-muted-foreground">
          Gestisci e monitora i progressi di tutti i team del progetto TAM.
        </p>
      </div>

      {/* Team Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {teams.map((team) => (
          <Card key={team.id} className="relative">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    {team.name}
                  </CardTitle>
                  <CardDescription>{team.description}</CardDescription>
                </div>
                <Badge variant="outline" className={`${getStatusColor(team.status)} text-white`}>
                  {getStatusText(team.status)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Team Leader */}
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={team.leaderAvatar} alt={team.leader} />
                  <AvatarFallback>{team.leader.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">Leader: {team.leader}</p>
                  <p className="text-xs text-muted-foreground">{team.members} membri attivi</p>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Completamento</span>
                  <span>{team.progress}%</span>
                </div>
                <Progress value={team.progress} className="h-2" />
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Budget</span>
                  <span>€{team.budgetUsed.toLocaleString()} / €{team.budget.toLocaleString()}</span>
                </div>
                <Progress value={(team.budgetUsed / team.budget) * 100} className="h-2" />
              </div>

              {/* Weekly Tasks */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Questa Settimana</h4>
                <div className="space-y-1">
                  {team.weeklyTasks.map((task, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      {task.completed ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <Clock className="h-4 w-4 text-yellow-500" />
                      )}
                      <span className={task.completed ? 'line-through text-muted-foreground' : ''}>
                        {task.task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Last Update */}
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-xs text-muted-foreground">
                  Ultimo aggiornamento: {team.lastUpdate}
                </span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEditTeam(team)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDeleteTeam(team.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    Dettagli
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Azioni Rapide</CardTitle>
          <CardDescription>
            Gestisci i team e monitora i progressi
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={handleAddTeam}>
              <Plus className="mr-2 h-4 w-4" />
              Aggiungi Team
            </Button>
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Pianifica Riunione
            </Button>
            <Button variant="outline">
              <Euro className="mr-2 h-4 w-4" />
              Report Budget
            </Button>
            <Button variant="outline">
              <AlertCircle className="mr-2 h-4 w-4" />
              Segnala Problema
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Team Form Modal */}
      <TeamForm 
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        editingTeam={editingTeam}
        onSave={handleSaveTeam}
      />
    </div>
  )
}

export default Teams


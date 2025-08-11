import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import React, { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, MapPin, Users, Filter, Plus, Edit, Trash2 } from 'lucide-react'
import EventForm from './EventForm'

const CalendarPage = () => {
  const [events, setEvents] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [loading, setLoading] = useState(true)

  // Caricamento dati da API
  useEffect(() => {
    loadEvents()
  }, [])

  const loadEvents = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/notion/events')
      const data = await response.json()
      if (data.success) {
        setEvents(data.events || [])
      } else {
        console.error('Errore caricamento eventi:', data.error)
        // Fallback ai dati di esempio
        setEvents(getExampleEvents())
      }
    } catch (error) {
      console.error('Errore:', error)
      // Fallback ai dati di esempio
      setEvents(getExampleEvents())
    } finally {
      setLoading(false)
    }
  }

  const getExampleEvents = () => [
    {
      id: 1,
      title: 'Team Costruzioni: Fondamenta sauna',
      date: '2025-08-09',
      time: '09:00',
      duration: '4 ore',
      team: 'Costruzioni',
      type: 'work',
      location: 'Area costruzioni',
      participants: 8,
      maxParticipants: 10,
      description: 'Lavori di preparazione e getto delle fondamenta per la nuova sauna'
    },
    {
      id: 2,
      title: 'Team Bosco: Potatura zona ovest',
      date: '2025-08-09',
      time: '14:00',
      duration: '3 ore',
      team: 'Riqualifica Bosco',
      type: 'work',
      location: 'Zona ovest del bosco',
      participants: 6,
      maxParticipants: 8,
      description: 'Potatura degli alberi nella zona ovest per migliorare la crescita'
    },
    {
      id: 3,
      title: 'Team Ristruttura: Elettricista magazzini',
      date: '2025-08-10',
      time: '08:00',
      duration: '6 ore',
      team: 'Ristrutturazioni',
      type: 'work',
      location: 'Magazzini storici',
      participants: 4,
      maxParticipants: 6,
      description: 'Installazione nuovo impianto elettrico nei magazzini'
    },
    {
      id: 4,
      title: 'Workshop Permacultura',
      date: '2025-08-10',
      time: '15:00',
      duration: '2 ore',
      team: 'Tutti',
      type: 'workshop',
      location: 'Area comune',
      participants: 23,
      maxParticipants: 30,
      description: 'Workshop introduttivo ai principi della permacultura'
    },
    {
      id: 5,
      title: 'Volontariato aperto - Pulizia bosco',
      date: '2025-08-11',
      time: '09:00',
      duration: '4 ore',
      team: 'Riqualifica Bosco',
      type: 'volunteer',
      location: 'Tutto il bosco',
      participants: 15,
      maxParticipants: 25,
      description: 'Giornata di volontariato aperta a tutti per la pulizia del bosco'
    },
    {
      id: 6,
      title: 'LIVE STREAMING serale',
      date: '2025-08-11',
      time: '20:00',
      duration: '1 ora',
      team: 'Comunicazione',
      type: 'meeting',
      location: 'Online',
      participants: 89,
      maxParticipants: 100,
      description: 'Live streaming settimanale con aggiornamenti del progetto'
    },
    {
      id: 7,
      title: 'Weekend Comunitario',
      date: '2025-08-12',
      time: '10:00',
      duration: '8 ore',
      team: 'Tutti',
      type: 'social',
      location: 'Tutta l\'area',
      participants: 45,
      maxParticipants: 60,
      description: 'Giornata porte aperte con pranzo sociale e attività per tutti'
    },
    {
      id: 8,
      title: 'Assemblea mensile',
      date: '2025-08-13',
      time: '15:00',
      duration: '2 ore',
      team: 'Tutti',
      type: 'meeting',
      location: 'Area comune',
      participants: 67,
      maxParticipants: 80,
      description: 'Assemblea mensile per decisioni comunitarie e aggiornamenti'
    }
  ]

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'work': return 'bg-blue-500'
      case 'workshop': return 'bg-green-500'
      case 'volunteer': return 'bg-orange-500'
      case 'meeting': return 'bg-purple-500'
      case 'social': return 'bg-pink-500'
      default: return 'bg-gray-500'
    }
  }

  const getEventTypeText = (type) => {
    switch (type) {
      case 'work': return 'Lavoro'
      case 'workshop': return 'Workshop'
      case 'volunteer': return 'Volontariato'
      case 'meeting': return 'Assemblea'
      case 'social': return 'Sociale'
      default: return 'Altro'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Oggi'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Domani'
    } else {
      return date.toLocaleDateString('it-IT', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long' 
      })
    }
  }

  // Raggruppa eventi per data
  const eventsByDate = events.reduce((acc, event) => {
    const date = event.date
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(event)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Calendario Globale</h1>
        <p className="text-muted-foreground">
          Tutti gli eventi e le attività della comunità TAM in un unico posto.
        </p>
      </div>

      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Filtri e Azioni</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Tutti i Team
            </Button>
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Questa Settimana
            </Button>
            <Button variant="outline" size="sm">
              <Users className="mr-2 h-4 w-4" />
              I Miei Eventi
            </Button>
            <Button size="sm" onClick={() => setShowForm(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Nuovo Evento
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Events Timeline */}
      <div className="space-y-6">
        {Object.entries(eventsByDate).map(([date, dayEvents]) => (
          <div key={date} className="space-y-4">
            <h2 className="text-xl font-semibold border-b pb-2">
              {formatDate(date)}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {dayEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{event.title}</CardTitle>
                        <CardDescription>{event.description}</CardDescription>
                      </div>
                      <Badge className={`${getEventTypeColor(event.type)} text-white`}>
                        {getEventTypeText(event.type)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {/* Time and Duration */}
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{event.time} ({event.duration})</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{event.location}</span>
                    </div>

                    {/* Participants */}
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{event.participants}/{event.maxParticipants} partecipanti</span>
                      <div className="flex-1">
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Team */}
                    <div className="flex items-center justify-between pt-2 border-t">
                      <Badge variant="outline">{event.team}</Badge>
                      <div className="space-x-2">
                        <Button variant="outline" size="sm">
                          Dettagli
                        </Button>
                        {event.participants < event.maxParticipants && (
                          <Button size="sm">
                            Partecipa
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Calendar Integration */}
      <Card>
        <CardHeader>
          <CardTitle>Sincronizzazione Calendario</CardTitle>
          <CardDescription>
            Sincronizza gli eventi TAM con il tuo calendario personale
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Esporta Google Calendar
            </Button>
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Esporta iCal
            </Button>
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Link Calendario
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Event Form Modal */}
      <EventForm
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingEvent(null);
        }}
        editingEvent={editingEvent}
        onSave={() => {
          loadEvents();
          setShowForm(false);
          setEditingEvent(null);
        }}
      />
    </div>
  )
}

export default CalendarPage


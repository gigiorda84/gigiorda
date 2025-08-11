import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, Euro, MapPin, Users, TreePine, Hammer, Home as HomeIcon } from 'lucide-react'

const Dashboard = () => {
  // Dati di esempio - in produzione verranno da Notion API
  const projectStats = {
    daysFromStart: 127,
    volunteerHours: 2847,
    treesPlanted: 156,
    completedArea: 1240,
    budgetUsed: 127450,
    totalBudget: 400000,
    activeSupporters: 187,
    totalSupporters: 200
  }

  const projectProgress = [
    { name: 'Costruzioni', progress: 80, color: 'bg-blue-500' },
    { name: 'Riqualifica', progress: 60, color: 'bg-green-500' },
    { name: 'Ristrutturazioni', progress: 40, color: 'bg-orange-500' },
    { name: 'Comunicazione', progress: 100, color: 'bg-purple-500' }
  ]

  const highlights = [
    'Prima sauna completata! 🎉',
    '23 volontari nel weekend pulizia bosco',
    'Nuovo sentiero verso il torrente aperto',
    'Live streaming venerdì: 89 partecipanti'
  ]

  const upcomingEvents = [
    { title: 'Team Costruzioni - Installazione ponte', time: 'Oggi', type: 'work' },
    { title: 'Workshop permacultura', time: 'Domani 15:00', type: 'workshop' },
    { title: 'Volontariato aperto - Glamping setup', time: 'Weekend', type: 'volunteer' },
    { title: 'Assemblea mensile online', time: 'Lunedì 20:00', type: 'meeting' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard TAM Community</h1>
        <p className="text-muted-foreground">
          Benvenuto nella dashboard della comunità TAM. Qui puoi vedere lo stato di avanzamento del progetto.
        </p>
      </div>

      {/* Stato Progetto */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hammer className="h-5 w-5" />
            Stato Progetto
          </CardTitle>
          <CardDescription>Progresso generale TAM</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {projectProgress.map((item) => (
            <div key={item.name} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{item.name}</span>
                <span>{item.progress}%</span>
              </div>
              <Progress value={item.progress} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Numeri Live */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Giorni dall'inizio</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.daysFromStart}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ore volontariato</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.volunteerHours.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alberi piantati</CardTitle>
            <TreePine className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.treesPlanted}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">m² completati</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.completedArea.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* Budget e Sostenitori */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Euro className="h-5 w-5" />
              Budget Utilizzato
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>€{projectStats.budgetUsed.toLocaleString()} / €{projectStats.totalBudget.toLocaleString()}</span>
                <span>{Math.round((projectStats.budgetUsed / projectStats.totalBudget) * 100)}%</span>
              </div>
              <Progress value={(projectStats.budgetUsed / projectStats.totalBudget) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Sostenitori Attivi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{projectStats.activeSupporters}/{projectStats.totalSupporters}</span>
                <span>{Math.round((projectStats.activeSupporters / projectStats.totalSupporters) * 100)}%</span>
              </div>
              <Progress value={(projectStats.activeSupporters / projectStats.totalSupporters) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Highlights e Eventi */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>🔥 Highlights della Settimana</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">{highlight}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>📅 Prossimi Eventi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                  <Badge variant="outline">
                    {event.type === 'work' && 'Lavoro'}
                    {event.type === 'workshop' && 'Workshop'}
                    {event.type === 'volunteer' && 'Volontariato'}
                    {event.type === 'meeting' && 'Assemblea'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard


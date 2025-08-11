import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Trophy, Clock, Star, Users, Award, Calendar, MapPin, Plus } from 'lucide-react'

const Volunteers = () => {
  // Dati di esempio - in produzione verranno da Notion API
  const myProfile = {
    name: 'Mario Rossi',
    avatar: '/api/placeholder/80/80',
    totalHours: 47,
    credits: 235,
    ranking: 12,
    memberSince: '2025-03-15',
    skills: ['Carpenteria', 'Giardinaggio', 'Fotografia'],
    level: 'Custode Attivo',
    nextLevelCredits: 265,
    recentActivities: [
      { activity: 'Pulizia bosco', hours: 4, date: '2025-08-07', credits: 20 },
      { activity: 'Workshop permacultura', hours: 2, date: '2025-08-06', credits: 10 },
      { activity: 'Installazione ponte', hours: 6, date: '2025-08-04', credits: 30 }
    ]
  }

  const leaderboard = [
    { rank: 1, name: 'Anna Bianchi', hours: 156, credits: 780, avatar: '/api/placeholder/40/40', level: 'Custode Esperto' },
    { rank: 2, name: 'Marco Verdi', hours: 142, credits: 710, avatar: '/api/placeholder/40/40', level: 'Custode Esperto' },
    { rank: 3, name: 'Giuseppe Verde', hours: 128, credits: 640, avatar: '/api/placeholder/40/40', level: 'Custode Esperto' },
    { rank: 4, name: 'Laura Neri', hours: 98, credits: 490, avatar: '/api/placeholder/40/40', level: 'Custode Avanzato' },
    { rank: 5, name: 'Francesco Blu', hours: 87, credits: 435, avatar: '/api/placeholder/40/40', level: 'Custode Avanzato' },
    { rank: 6, name: 'Giulia Rosa', hours: 76, credits: 380, avatar: '/api/placeholder/40/40', level: 'Custode Avanzato' },
    { rank: 7, name: 'Roberto Giallo', hours: 65, credits: 325, avatar: '/api/placeholder/40/40', level: 'Custode Attivo' },
    { rank: 8, name: 'Elena Viola', hours: 58, credits: 290, avatar: '/api/placeholder/40/40', level: 'Custode Attivo' },
    { rank: 9, name: 'Luca Arancio', hours: 52, credits: 260, avatar: '/api/placeholder/40/40', level: 'Custode Attivo' },
    { rank: 10, name: 'Chiara Verde', hours: 49, credits: 245, avatar: '/api/placeholder/40/40', level: 'Custode Attivo' }
  ]

  const availableActivities = [
    {
      id: 1,
      title: 'Pulizia sentiero nord',
      team: 'Riqualifica Bosco',
      date: '2025-08-10',
      time: '09:00',
      duration: '3 ore',
      credits: 15,
      maxVolunteers: 8,
      currentVolunteers: 3,
      skills: ['Giardinaggio'],
      difficulty: 'Facile'
    },
    {
      id: 2,
      title: 'Assistenza installazione ponte',
      team: 'Costruzioni',
      date: '2025-08-11',
      time: '08:00',
      duration: '6 ore',
      credits: 30,
      maxVolunteers: 4,
      currentVolunteers: 2,
      skills: ['Carpenteria'],
      difficulty: 'Medio'
    },
    {
      id: 3,
      title: 'Documentazione fotografica',
      team: 'Comunicazione',
      date: '2025-08-12',
      time: '14:00',
      duration: '2 ore',
      credits: 10,
      maxVolunteers: 2,
      currentVolunteers: 0,
      skills: ['Fotografia'],
      difficulty: 'Facile'
    },
    {
      id: 4,
      title: 'Preparazione area glamping',
      team: 'Costruzioni',
      date: '2025-08-13',
      time: '10:00',
      duration: '4 ore',
      credits: 20,
      maxVolunteers: 6,
      currentVolunteers: 1,
      skills: ['Giardinaggio', 'Carpenteria'],
      difficulty: 'Medio'
    }
  ]

  const achievements = [
    { name: 'Prima Volta', description: 'Completa la tua prima attività', earned: true, icon: '🌱' },
    { name: 'Dedizione', description: 'Raggiungi 50 ore di volontariato', earned: true, icon: '⏰' },
    { name: 'Tuttofare', description: 'Partecipa ad attività di 3 team diversi', earned: true, icon: '🔧' },
    { name: 'Fotografo', description: 'Documenta 10 attività', earned: false, icon: '📸' },
    { name: 'Costruttore', description: 'Raggiungi 100 ore di volontariato', earned: false, icon: '🏗️' },
    { name: 'Custode Leggenda', description: 'Raggiungi 200 ore di volontariato', earned: false, icon: '👑' }
  ]

  const levels = [
    { name: 'Nuovo Custode', minCredits: 0, color: 'bg-gray-500' },
    { name: 'Custode Attivo', minCredits: 100, color: 'bg-green-500' },
    { name: 'Custode Avanzato', minCredits: 300, color: 'bg-blue-500' },
    { name: 'Custode Esperto', minCredits: 500, color: 'bg-purple-500' },
    { name: 'Custode Maestro', minCredits: 1000, color: 'bg-yellow-500' }
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Facile': return 'bg-green-500'
      case 'Medio': return 'bg-yellow-500'
      case 'Difficile': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('it-IT', { 
      weekday: 'long',
      day: 'numeric', 
      month: 'long'
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Sistema Volontariato</h1>
        <p className="text-muted-foreground">
          Contribuisci al progetto TAM e guadagna crediti attraverso il volontariato gamificato.
        </p>
      </div>

      {/* My Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Il Mio Profilo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={myProfile.avatar} alt={myProfile.name} />
              <AvatarFallback>{myProfile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="text-xl font-semibold">{myProfile.name}</h3>
                <Badge className="bg-purple-500 text-white">{myProfile.level}</Badge>
              </div>
              
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{myProfile.totalHours}</div>
                  <div className="text-sm text-muted-foreground">Ore Totali</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{myProfile.credits}</div>
                  <div className="text-sm text-muted-foreground">Crediti</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">#{myProfile.ranking}</div>
                  <div className="text-sm text-muted-foreground">Classifica</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progresso al prossimo livello</span>
                  <span>{myProfile.credits}/{myProfile.nextLevelCredits} crediti</span>
                </div>
                <Progress value={(myProfile.credits / myProfile.nextLevelCredits) * 100} className="h-2" />
              </div>

              <div className="flex flex-wrap gap-1">
                {myProfile.skills.map((skill) => (
                  <Badge key={skill} variant="outline">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Activities */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Attività Disponibili
              </CardTitle>
              <CardDescription>
                Partecipa alle attività e guadagna crediti
              </CardDescription>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Proponi Attività
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {availableActivities.map((activity) => (
              <Card key={activity.id} className="border-l-4 border-l-blue-500">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{activity.title}</CardTitle>
                      <CardDescription>{formatDate(activity.date)} alle {activity.time}</CardDescription>
                    </div>
                    <Badge className={`${getDifficultyColor(activity.difficulty)} text-white`}>
                      {activity.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{activity.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="font-medium">{activity.credits} crediti</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{activity.currentVolunteers}/{activity.maxVolunteers} volontari</span>
                    <div className="flex-1">
                      <Progress value={(activity.currentVolunteers / activity.maxVolunteers) * 100} className="h-2" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{activity.team}</Badge>
                    {activity.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                    ))}
                  </div>

                  <Button 
                    className="w-full" 
                    disabled={activity.currentVolunteers >= activity.maxVolunteers}
                  >
                    {activity.currentVolunteers >= activity.maxVolunteers ? 'Completo' : 'Partecipa'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Leaderboard and Achievements */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Classifica Custodi
            </CardTitle>
            <CardDescription>
              I volontari più attivi della comunità
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboard.slice(0, 10).map((volunteer) => (
                <div key={volunteer.rank} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    volunteer.rank <= 3 ? 'bg-yellow-500 text-white' : 'bg-muted'
                  }`}>
                    {volunteer.rank}
                  </div>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={volunteer.avatar} alt={volunteer.name} />
                    <AvatarFallback>{volunteer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">{volunteer.name}</p>
                    <p className="text-xs text-muted-foreground">{volunteer.level}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{volunteer.hours}h</p>
                    <p className="text-xs text-muted-foreground">{volunteer.credits} crediti</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Obiettivi
            </CardTitle>
            <CardDescription>
              Sblocca nuovi traguardi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div key={achievement.name} className={`flex items-center gap-3 p-3 rounded-lg border ${
                  achievement.earned ? 'bg-green-50 border-green-200' : 'bg-muted/50'
                }`}>
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <p className={`font-medium ${achievement.earned ? 'text-green-700' : ''}`}>
                      {achievement.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                  {achievement.earned && (
                    <Badge className="bg-green-500 text-white">Completato</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Le Mie Attività Recenti</CardTitle>
          <CardDescription>
            Cronologia delle tue ultime partecipazioni
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {myProfile.recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{activity.activity}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(activity.date)} • {activity.hours} ore
                  </p>
                </div>
                <Badge className="bg-green-500 text-white">
                  +{activity.credits} crediti
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Volunteers


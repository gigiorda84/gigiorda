import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { User, Mail, Phone, MapPin, Calendar, Star, Trophy, Clock, Settings, Edit, Save } from 'lucide-react'

const Profile = () => {
  // Dati di esempio - in produzione verranno da Notion API
  const userProfile = {
    name: 'Mario Rossi',
    email: 'mario.rossi@email.com',
    phone: '+39 123 456 7890',
    city: 'Torino',
    avatar: '/api/placeholder/120/120',
    memberSince: '2025-03-15',
    bio: 'Appassionato di sostenibilità e costruzioni ecologiche. Lavoro come ingegnere civile e nel tempo libero mi dedico al volontariato ambientale.',
    skills: ['Carpenteria', 'Giardinaggio', 'Fotografia', 'Gestione Progetti'],
    interests: ['Permacultura', 'Energie Rinnovabili', 'Bioedilizia', 'Comunità Sostenibili'],
    
    // Statistiche volontariato
    volunteerStats: {
      totalHours: 47,
      credits: 235,
      ranking: 12,
      level: 'Custode Attivo',
      nextLevelCredits: 265,
      activitiesCompleted: 15,
      teamsJoined: 3
    },

    // Contributi finanziari
    financialContributions: {
      monthlyContribution: 500,
      totalContributed: 2000,
      nextPayment: '2025-09-01',
      paymentMethod: 'Bonifico Bancario'
    },

    // Team di appartenenza
    teams: [
      { name: 'Costruzioni', role: 'Volontario', joinDate: '2025-03-20' },
      { name: 'Riqualifica Bosco', role: 'Volontario', joinDate: '2025-04-10' },
      { name: 'Comunicazione', role: 'Fotografo', joinDate: '2025-05-15' }
    ],

    // Attività recenti
    recentActivities: [
      { activity: 'Pulizia bosco', date: '2025-08-07', hours: 4, credits: 20 },
      { activity: 'Workshop permacultura', date: '2025-08-06', hours: 2, credits: 10 },
      { activity: 'Installazione ponte', date: '2025-08-04', hours: 6, credits: 30 },
      { activity: 'Documentazione fotografica', date: '2025-08-02', hours: 3, credits: 15 },
      { activity: 'Assemblaggio sauna', date: '2025-07-30', hours: 8, credits: 40 }
    ],

    // Preferenze
    preferences: {
      notifications: {
        email: true,
        push: true,
        sms: false
      },
      privacy: {
        showProfile: true,
        showStats: true,
        showActivities: true
      },
      availability: {
        weekdays: false,
        weekends: true,
        evenings: true
      }
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('it-IT', { 
      day: 'numeric', 
      month: 'long',
      year: 'numeric'
    })
  }

  const calculateMembershipDuration = (startDate) => {
    const start = new Date(startDate)
    const now = new Date()
    const diffInMonths = Math.floor((now - start) / (1000 * 60 * 60 * 24 * 30))
    return diffInMonths
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Il Mio Profilo</h1>
        <p className="text-muted-foreground">
          Gestisci le tue informazioni personali e le preferenze dell'account.
        </p>
      </div>

      {/* Profile Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Informazioni Personali
            </CardTitle>
            <Button variant="outline" size="sm">
              <Edit className="mr-2 h-4 w-4" />
              Modifica
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
              <AvatarFallback className="text-lg">
                {userProfile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input id="name" value={userProfile.name} readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" value={userProfile.email} readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefono</Label>
                  <Input id="phone" value={userProfile.phone} readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">Città</Label>
                  <Input id="city" value={userProfile.city} readOnly />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Biografia</Label>
                <Textarea id="bio" value={userProfile.bio} readOnly className="min-h-[80px]" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Volunteer Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Statistiche Volontariato
          </CardTitle>
          <CardDescription>
            Il tuo contributo alla comunità TAM
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{userProfile.volunteerStats.totalHours}</div>
              <div className="text-sm text-muted-foreground">Ore Totali</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{userProfile.volunteerStats.credits}</div>
              <div className="text-sm text-muted-foreground">Crediti</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">#{userProfile.volunteerStats.ranking}</div>
              <div className="text-sm text-muted-foreground">Classifica</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{userProfile.volunteerStats.activitiesCompleted}</div>
              <div className="text-sm text-muted-foreground">Attività</div>
            </div>
          </div>
          
          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center">
              <Badge className="bg-purple-500 text-white">{userProfile.volunteerStats.level}</Badge>
              <span className="text-sm text-muted-foreground">
                {userProfile.volunteerStats.credits}/{userProfile.volunteerStats.nextLevelCredits} crediti al prossimo livello
              </span>
            </div>
            <Progress 
              value={(userProfile.volunteerStats.credits / userProfile.volunteerStats.nextLevelCredits) * 100} 
              className="h-2" 
            />
          </div>
        </CardContent>
      </Card>

      {/* Skills and Interests */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Competenze</CardTitle>
            <CardDescription>
              Le tue abilità e specializzazioni
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {userProfile.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="bg-blue-50">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Interessi</CardTitle>
            <CardDescription>
              I tuoi ambiti di interesse
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {userProfile.interests.map((interest) => (
                <Badge key={interest} variant="outline" className="bg-green-50">
                  {interest}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Contributions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Contributi Finanziari
          </CardTitle>
          <CardDescription>
            Il tuo sostegno economico al progetto
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                €{userProfile.financialContributions.monthlyContribution}
              </div>
              <div className="text-sm text-muted-foreground">Contributo Mensile</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                €{userProfile.financialContributions.totalContributed}
              </div>
              <div className="text-sm text-muted-foreground">Totale Contribuito</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-orange-600">
                {calculateMembershipDuration(userProfile.memberSince)} mesi
              </div>
              <div className="text-sm text-muted-foreground">Membro da</div>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm">Prossimo pagamento:</span>
              <span className="font-medium">{formatDate(userProfile.financialContributions.nextPayment)}</span>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-sm">Metodo di pagamento:</span>
              <span className="font-medium">{userProfile.financialContributions.paymentMethod}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Teams */}
      <Card>
        <CardHeader>
          <CardTitle>I Miei Team</CardTitle>
          <CardDescription>
            Team di cui fai parte
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {userProfile.teams.map((team) => (
              <div key={team.name} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{team.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {team.role} • Membro dal {formatDate(team.joinDate)}
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Dettagli
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Attività Recenti
          </CardTitle>
          <CardDescription>
            Le tue ultime partecipazioni
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {userProfile.recentActivities.map((activity, index) => (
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

      {/* Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Impostazioni Account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              <Mail className="mr-2 h-4 w-4" />
              Gestisci Notifiche
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <User className="mr-2 h-4 w-4" />
              Privacy e Sicurezza
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Disponibilità Volontariato
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Settings className="mr-2 h-4 w-4" />
              Preferenze App
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Profile


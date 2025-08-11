import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
import { MessageCircle, Send, Heart, Reply, Pin, Filter, Plus, AlertCircle, Users, Megaphone } from 'lucide-react'

const Messages = () => {
  // Dati di esempio - in produzione verranno da Notion API
  const messages = [
    {
      id: 1,
      title: 'Completamento Prima Sauna! 🎉',
      content: 'Siamo orgogliosi di annunciare che la prima sauna del progetto TAM è stata completata! Un ringraziamento speciale a tutto il team Costruzioni per il lavoro eccezionale. La sauna sarà disponibile per tutti i custodi a partire da questo weekend.',
      author: 'Marco Verdi',
      authorAvatar: '/api/placeholder/40/40',
      date: '2025-08-08T14:30:00',
      type: 'announcement',
      team: 'Costruzioni',
      priority: 'high',
      likes: 47,
      replies: 12,
      isLiked: true,
      isPinned: true,
      readCount: 156
    },
    {
      id: 2,
      title: 'Domanda: Materiali per il ponte pedonale',
      content: 'Ciao a tutti! Sto organizzando i materiali per il nuovo ponte pedonale. Qualcuno sa se abbiamo ancora delle tavole di larice in magazzino? E per le viti, che misura dovremmo usare per questo tipo di struttura?',
      author: 'Giuseppe Verde',
      authorAvatar: '/api/placeholder/40/40',
      date: '2025-08-08T10:15:00',
      type: 'question',
      team: 'Costruzioni',
      priority: 'medium',
      likes: 8,
      replies: 5,
      isLiked: false,
      isPinned: false,
      readCount: 89
    },
    {
      id: 3,
      title: 'Aggiornamento Budget Agosto',
      content: 'Ecco il riepilogo delle spese di agosto fino ad oggi: €19.871 utilizzati su un budget mensile di €33.333. Siamo in linea con le previsioni. Dettagli completi nella sezione Budget.',
      author: 'Laura Neri',
      authorAvatar: '/api/placeholder/40/40',
      date: '2025-08-08T09:00:00',
      type: 'official',
      team: null,
      priority: 'medium',
      likes: 23,
      replies: 3,
      isLiked: true,
      isPinned: false,
      readCount: 134
    },
    {
      id: 4,
      title: 'Volontari cercasi per pulizia bosco',
      content: 'Domenica 11 agosto organizziamo una giornata di volontariato per la pulizia del bosco. Cerchiamo 15-20 volontari. Orario: 9:00-13:00. Pranzo offerto dalla comunità! Chi è interessato?',
      author: 'Anna Bianchi',
      authorAvatar: '/api/placeholder/40/40',
      date: '2025-08-07T16:45:00',
      type: 'team_chat',
      team: 'Riqualifica Bosco',
      priority: 'medium',
      likes: 31,
      replies: 18,
      isLiked: true,
      isPinned: false,
      readCount: 98
    },
    {
      id: 5,
      title: 'URGENTE: Problema elettrico magazzini',
      content: 'Abbiamo riscontrato un problema con l\'impianto elettrico nei magazzini storici. Per sicurezza, l\'area è temporaneamente off-limits. L\'elettricista arriverà domani mattina. Aggiornamenti a seguire.',
      author: 'Giuseppe Verde',
      authorAvatar: '/api/placeholder/40/40',
      date: '2025-08-07T14:20:00',
      type: 'official',
      team: 'Ristrutturazioni',
      priority: 'urgent',
      likes: 12,
      replies: 7,
      isLiked: false,
      isPinned: true,
      readCount: 187
    },
    {
      id: 6,
      title: 'Foto del progresso - Settimana 32',
      content: 'Ho caricato le nuove foto del progresso nella galleria. Questa settimana abbiamo documentato i lavori sulla sauna, il ponte e la pulizia del bosco. Che ne pensate del nuovo angolo relax vicino al torrente?',
      author: 'Laura Neri',
      authorAvatar: '/api/placeholder/40/40',
      date: '2025-08-07T11:30:00',
      type: 'team_chat',
      team: 'Comunicazione',
      priority: 'low',
      likes: 28,
      replies: 9,
      isLiked: true,
      isPinned: false,
      readCount: 76
    }
  ]

  const getTypeColor = (type) => {
    switch (type) {
      case 'announcement': return 'bg-blue-500'
      case 'question': return 'bg-yellow-500'
      case 'official': return 'bg-purple-500'
      case 'team_chat': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getTypeText = (type) => {
    switch (type) {
      case 'announcement': return 'Annuncio'
      case 'question': return 'Domanda'
      case 'official': return 'Ufficiale'
      case 'team_chat': return 'Chat Team'
      default: return 'Messaggio'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500'
      case 'high': return 'bg-orange-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'urgent': return 'Urgente'
      case 'high': return 'Alta'
      case 'medium': return 'Media'
      case 'low': return 'Bassa'
      default: return 'Normale'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) {
      return 'Ora'
    } else if (diffInHours < 24) {
      return `${diffInHours}h fa`
    } else {
      return date.toLocaleDateString('it-IT', { 
        day: 'numeric', 
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('it-IT', { 
      hour: '2-digit', 
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Comunicazioni</h1>
        <p className="text-muted-foreground">
          Centro di comunicazione integrato per la comunità TAM.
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
              Tutti i Messaggi
            </Button>
            <Button variant="outline" size="sm">
              <Pin className="mr-2 h-4 w-4" />
              Messaggi Fissati
            </Button>
            <Button variant="outline" size="sm">
              <Users className="mr-2 h-4 w-4" />
              I Miei Team
            </Button>
            <Button variant="outline" size="sm">
              <AlertCircle className="mr-2 h-4 w-4" />
              Urgenti
            </Button>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Nuovo Messaggio
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* New Message */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Scrivi un Messaggio
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Megaphone className="mr-2 h-4 w-4" />
              Annuncio
            </Button>
            <Button variant="outline" size="sm">
              <MessageCircle className="mr-2 h-4 w-4" />
              Domanda
            </Button>
            <Button variant="outline" size="sm">
              <Users className="mr-2 h-4 w-4" />
              Chat Team
            </Button>
          </div>
          <Textarea 
            placeholder="Condividi un aggiornamento, fai una domanda o avvia una discussione..."
            className="min-h-[100px]"
          />
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Team: Tutti</Button>
              <Button variant="outline" size="sm">Priorità: Media</Button>
            </div>
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Pubblica
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Messages Feed */}
      <div className="space-y-4">
        {messages.map((message) => (
          <Card key={message.id} className={`${message.isPinned ? 'border-l-4 border-l-yellow-500' : ''}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={message.authorAvatar} alt={message.author} />
                    <AvatarFallback>{message.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{message.author}</h3>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(message.date)}
                      </span>
                      {message.isPinned && (
                        <Pin className="h-4 w-4 text-yellow-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getTypeColor(message.type)} text-white text-xs`}>
                        {getTypeText(message.type)}
                      </Badge>
                      <Badge className={`${getPriorityColor(message.priority)} text-white text-xs`}>
                        {getPriorityText(message.priority)}
                      </Badge>
                      {message.team && (
                        <Badge variant="outline" className="text-xs">
                          {message.team}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatTime(message.date)}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">{message.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {message.content}
                </p>
              </div>

              {/* Message Stats */}
              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{message.readCount} visualizzazioni</span>
                  <span>{message.replies} risposte</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className={message.isLiked ? 'text-red-500' : ''}
                  >
                    <Heart className={`mr-1 h-4 w-4 ${message.isLiked ? 'fill-current' : ''}`} />
                    {message.likes}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Reply className="mr-1 h-4 w-4" />
                    Rispondi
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

      {/* Communication Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Linee Guida per la Comunicazione</CardTitle>
          <CardDescription>
            Come comunicare efficacemente nella comunità TAM
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-medium">Tipi di Messaggio</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• <strong>Annuncio:</strong> Comunicazioni importanti per tutti</li>
                <li>• <strong>Domanda:</strong> Richieste di aiuto o informazioni</li>
                <li>• <strong>Ufficiale:</strong> Comunicazioni formali e aggiornamenti</li>
                <li>• <strong>Chat Team:</strong> Discussioni specifiche del team</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Priorità</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• <strong>Urgente:</strong> Richiede attenzione immediata</li>
                <li>• <strong>Alta:</strong> Importante ma non urgente</li>
                <li>• <strong>Media:</strong> Comunicazione standard</li>
                <li>• <strong>Bassa:</strong> Informazioni generali</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Messages


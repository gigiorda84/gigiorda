import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Camera, Calendar, MapPin, Users, Filter, Upload, Heart, Share2 } from 'lucide-react'
import PhotoUploadForm from './PhotoUploadForm'

const Gallery = () => {
  const [showUploadForm, setShowUploadForm] = useState(false);
  
  // Dati di esempio - in produzione verranno da Notion API
  const photos = [
    {
      id: 1,
      title: 'Prima sauna completata!',
      image: '/api/placeholder/400/300',
      date: '2025-08-08',
      team: 'Costruzioni',
      location: 'Area costruzioni',
      type: 'highlight',
      uploadedBy: 'Marco Verdi',
      uploaderAvatar: '/api/placeholder/40/40',
      description: 'La prima sauna del progetto TAM è finalmente completata. Un momento storico!',
      likes: 47,
      isLiked: true
    },
    {
      id: 2,
      title: 'Pulizia bosco - Prima',
      image: '/api/placeholder/400/300',
      date: '2025-08-07',
      team: 'Riqualifica Bosco',
      location: 'Zona nord bosco',
      type: 'before',
      uploadedBy: 'Anna Bianchi',
      uploaderAvatar: '/api/placeholder/40/40',
      description: 'Stato del bosco prima dei lavori di pulizia e riqualificazione',
      likes: 23,
      isLiked: false
    },
    {
      id: 3,
      title: 'Installazione ponte pedonale',
      image: '/api/placeholder/400/300',
      date: '2025-08-07',
      team: 'Costruzioni',
      location: 'Torrente Malone',
      type: 'during',
      uploadedBy: 'Giuseppe Verde',
      uploaderAvatar: '/api/placeholder/40/40',
      description: 'Lavori in corso per l\'installazione del nuovo ponte pedonale',
      likes: 31,
      isLiked: true
    },
    {
      id: 4,
      title: 'Workshop permacultura',
      image: '/api/placeholder/400/300',
      date: '2025-08-06',
      team: 'Tutti',
      location: 'Area comune',
      type: 'highlight',
      uploadedBy: 'Laura Neri',
      uploaderAvatar: '/api/placeholder/40/40',
      description: 'Momento del workshop di permacultura con 30 partecipanti',
      likes: 56,
      isLiked: true
    },
    {
      id: 5,
      title: 'Ristrutturazione magazzini - Dopo',
      image: '/api/placeholder/400/300',
      date: '2025-08-05',
      team: 'Ristrutturazioni',
      location: 'Magazzini storici',
      type: 'after',
      uploadedBy: 'Marco Verdi',
      uploaderAvatar: '/api/placeholder/40/40',
      description: 'Magazzini completamente ristrutturati con nuovo impianto elettrico',
      likes: 42,
      isLiked: false
    },
    {
      id: 6,
      title: 'Volontari al lavoro',
      image: '/api/placeholder/400/300',
      date: '2025-08-04',
      team: 'Riqualifica Bosco',
      location: 'Zona ovest',
      type: 'during',
      uploadedBy: 'Anna Bianchi',
      uploaderAvatar: '/api/placeholder/40/40',
      description: '15 volontari impegnati nella pulizia e sistemazione del bosco',
      likes: 38,
      isLiked: true
    },
    {
      id: 7,
      title: 'Area glamping - Prima',
      image: '/api/placeholder/400/300',
      date: '2025-08-03',
      team: 'Costruzioni',
      location: 'Area glamping',
      type: 'before',
      uploadedBy: 'Giuseppe Verde',
      uploaderAvatar: '/api/placeholder/40/40',
      description: 'Stato dell\'area destinata al glamping prima dei lavori',
      likes: 19,
      isLiked: false
    },
    {
      id: 8,
      title: 'Live streaming serale',
      image: '/api/placeholder/400/300',
      date: '2025-08-02',
      team: 'Comunicazione',
      location: 'Area comune',
      type: 'highlight',
      uploadedBy: 'Laura Neri',
      uploaderAvatar: '/api/placeholder/40/40',
      description: 'Momento del live streaming settimanale con 89 partecipanti online',
      likes: 67,
      isLiked: true
    }
  ]

  const getTypeColor = (type) => {
    switch (type) {
      case 'before': return 'bg-red-500'
      case 'during': return 'bg-yellow-500'
      case 'after': return 'bg-green-500'
      case 'highlight': return 'bg-purple-500'
      default: return 'bg-gray-500'
    }
  }

  const getTypeText = (type) => {
    switch (type) {
      case 'before': return 'Prima'
      case 'during': return 'Durante'
      case 'after': return 'Dopo'
      case 'highlight': return 'Highlight'
      default: return 'Altro'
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Galleria Progresso</h1>
        <p className="text-muted-foreground">
          Documenta e condividi i progressi del progetto TAM attraverso le immagini.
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
              <Camera className="mr-2 h-4 w-4" />
              Highlights
            </Button>
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Questa Settimana
            </Button>
            <Button size="sm" onClick={() => setShowUploadForm(true)}>
              <Upload className="mr-2 h-4 w-4" />
              Carica Foto
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Photo Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <Card key={photo.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative">
              <img 
                src={photo.image} 
                alt={photo.title}
                className="w-full h-48 object-cover"
              />
              <Badge 
                className={`absolute top-2 right-2 ${getTypeColor(photo.type)} text-white`}
              >
                {getTypeText(photo.type)}
              </Badge>
            </div>

            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{photo.title}</CardTitle>
              <CardDescription>{photo.description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              {/* Metadata */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{formatDate(photo.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{photo.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <Badge variant="outline">{photo.team}</Badge>
                </div>
              </div>

              {/* Uploader */}
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={photo.uploaderAvatar} alt={photo.uploadedBy} />
                  <AvatarFallback>{photo.uploadedBy.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground">
                  Caricata da {photo.uploadedBy}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className={photo.isLiked ? 'text-red-500' : ''}
                  >
                    <Heart className={`mr-1 h-4 w-4 ${photo.isLiked ? 'fill-current' : ''}`} />
                    {photo.likes}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="mr-1 h-4 w-4" />
                    Condividi
                  </Button>
                </div>
                <Button variant="outline" size="sm">
                  Dettagli
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upload Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Linee Guida per il Caricamento</CardTitle>
          <CardDescription>
            Come documentare al meglio i progressi del progetto
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-medium">Tipi di Foto</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• <strong>Prima:</strong> Stato iniziale di un\'area o progetto</li>
                <li>• <strong>Durante:</strong> Lavori in corso e attività</li>
                <li>• <strong>Dopo:</strong> Risultato finale completato</li>
                <li>• <strong>Highlight:</strong> Momenti speciali e traguardi</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Consigli</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Usa descrizioni chiare e dettagliate</li>
                <li>• Indica sempre la posizione esatta</li>
                <li>• Associa la foto al team responsabile</li>
                <li>• Carica foto di buona qualità</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Photo Upload Form Modal */}
      <PhotoUploadForm
        isOpen={showUploadForm}
        onClose={() => setShowUploadForm(false)}
        onSave={() => {
          // Ricarica le foto dopo il salvataggio
          setShowUploadForm(false);
        }}
      />
    </div>
  )
}

export default Gallery


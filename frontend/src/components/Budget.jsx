import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Euro, TrendingUp, TrendingDown, Calendar, FileText, Download, Filter } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const Budget = () => {
  // Dati di esempio - in produzione verranno da Notion API
  const budgetOverview = {
    totalBudget: 400000,
    usedBudget: 238450,
    remainingBudget: 161550,
    monthlyIncome: 8333, // 200 * 500 / 12
    monthlyExpenses: 19871
  }

  const teamBudgets = [
    { team: 'Costruzioni', allocated: 180000, used: 144000, remaining: 36000 },
    { team: 'Ristrutturazioni', allocated: 150000, used: 60000, remaining: 90000 },
    { team: 'Riqualifica Bosco', allocated: 35000, used: 22450, remaining: 12550 },
    { team: 'Comunicazione', allocated: 25000, used: 12000, remaining: 13000 },
    { team: 'Amministrazione', allocated: 10000, used: 0, remaining: 10000 }
  ]

  const recentTransactions = [
    {
      id: 1,
      description: 'Materiali per sauna - Legno e isolanti',
      amount: -3450,
      date: '2025-08-08',
      category: 'Costruzioni',
      type: 'expense',
      approvedBy: 'Marco Verdi',
      receipt: true
    },
    {
      id: 2,
      description: 'Contributi mensili custodi (Agosto)',
      amount: 8333,
      date: '2025-08-01',
      category: 'Entrate',
      type: 'income',
      approvedBy: 'Sistema',
      receipt: false
    },
    {
      id: 3,
      description: 'Elettricista magazzini - Manodopera',
      amount: -1200,
      date: '2025-08-07',
      category: 'Ristrutturazioni',
      type: 'expense',
      approvedBy: 'Giuseppe Verde',
      receipt: true
    },
    {
      id: 4,
      description: 'Attrezzature giardinaggio',
      amount: -450,
      date: '2025-08-06',
      category: 'Riqualifica Bosco',
      type: 'expense',
      approvedBy: 'Anna Bianchi',
      receipt: true
    },
    {
      id: 5,
      description: 'Hosting e dominio sito web',
      amount: -89,
      date: '2025-08-05',
      category: 'Comunicazione',
      type: 'expense',
      approvedBy: 'Laura Neri',
      receipt: true
    },
    {
      id: 6,
      description: 'Ponte pedonale - Materiali',
      amount: -2100,
      date: '2025-08-04',
      category: 'Costruzioni',
      type: 'expense',
      approvedBy: 'Marco Verdi',
      receipt: true
    }
  ]

  const monthlyData = [
    { month: 'Gen', entrate: 8333, spese: 15420 },
    { month: 'Feb', entrate: 8333, spese: 18750 },
    { month: 'Mar', entrate: 8333, spese: 22100 },
    { month: 'Apr', entrate: 8333, spese: 19800 },
    { month: 'Mag', entrate: 8333, spese: 21300 },
    { month: 'Giu', entrate: 8333, spese: 24600 },
    { month: 'Lug', entrate: 8333, spese: 26200 },
    { month: 'Ago', entrate: 8333, spese: 19871 }
  ]

  const categoryData = [
    { name: 'Costruzioni', value: 144000, color: '#3b82f6' },
    { name: 'Ristrutturazioni', value: 60000, color: '#10b981' },
    { name: 'Riqualifica Bosco', value: 22450, color: '#f59e0b' },
    { name: 'Comunicazione', value: 12000, color: '#8b5cf6' }
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('it-IT', { 
      day: 'numeric', 
      month: 'short'
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Budget Trasparente</h1>
        <p className="text-muted-foreground">
          Monitoraggio completo e trasparente di tutte le entrate e spese del progetto TAM.
        </p>
      </div>

      {/* Budget Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Totale</CardTitle>
            <Euro className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(budgetOverview.totalBudget)}</div>
            <p className="text-xs text-muted-foreground">
              Obiettivo 4 anni
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Utilizzato</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(budgetOverview.usedBudget)}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((budgetOverview.usedBudget / budgetOverview.totalBudget) * 100)}% del totale
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Rimanente</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(budgetOverview.remainingBudget)}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((budgetOverview.remainingBudget / budgetOverview.totalBudget) * 100)}% disponibile
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bilancio Mensile</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(budgetOverview.monthlyIncome - budgetOverview.monthlyExpenses)}
            </div>
            <p className="text-xs text-muted-foreground">
              Agosto 2025
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Budget Progress by Team */}
      <Card>
        <CardHeader>
          <CardTitle>Budget per Team</CardTitle>
          <CardDescription>
            Utilizzo del budget suddiviso per team di lavoro
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {teamBudgets.map((team) => (
            <div key={team.team} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{team.team}</span>
                <div className="text-sm text-muted-foreground">
                  {formatCurrency(team.used)} / {formatCurrency(team.allocated)}
                </div>
              </div>
              <Progress value={(team.used / team.allocated) * 100} className="h-2" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{Math.round((team.used / team.allocated) * 100)}% utilizzato</span>
                <span>{formatCurrency(team.remaining)} rimanenti</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Trend Mensile</CardTitle>
            <CardDescription>Entrate vs Spese per mese</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="entrate" fill="#10b981" name="Entrate" />
                <Bar dataKey="spese" fill="#ef4444" name="Spese" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuzione per Categoria</CardTitle>
            <CardDescription>Spese suddivise per categoria</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Transazioni Recenti</CardTitle>
              <CardDescription>
                Ultime entrate e spese registrate
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filtra
              </Button>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Esporta
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{transaction.description}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(transaction.date)}</span>
                    <Badge variant="outline">{transaction.category}</Badge>
                    {transaction.receipt && (
                      <Badge variant="outline">
                        <FileText className="mr-1 h-3 w-3" />
                        Ricevuta
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Approvato da: {transaction.approvedBy}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                  </p>
                  <Badge variant={transaction.type === 'income' ? 'default' : 'destructive'}>
                    {transaction.type === 'income' ? 'Entrata' : 'Spesa'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transparency Note */}
      <Card>
        <CardHeader>
          <CardTitle>Nota sulla Trasparenza</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Tutti i dati finanziari sono aggiornati in tempo reale e accessibili a tutti i membri della comunità TAM. 
            Ogni spesa deve essere approvata dal leader del team responsabile e supportata da ricevuta quando possibile. 
            I contributi mensili dei custodi vengono registrati automaticamente il primo giorno di ogni mese.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default Budget


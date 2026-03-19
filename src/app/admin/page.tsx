'use client'
import { useState } from 'react'
import { adminStats, clients } from '@/data/mockData'
import { Sparkles, TrendingUp, CalendarDays, Users, Star, AlertTriangle, Package, Bell, Search, LogOut } from 'lucide-react'
import Link from 'next/link'

export default function AdminPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const filteredClients = clients.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const priorityColors = {
    high: 'bg-red-50 border-red-200 text-red-700',
    medium: 'bg-orange-50 border-orange-200 text-orange-700',
    low: 'bg-blue-50 border-blue-200 text-blue-700',
    info: 'bg-brand-gold/5 border-brand-gold/20 text-brand-gold',
  }

  const priorityIcons = {
    high: AlertTriangle,
    medium: Package,
    low: Star,
    info: Bell,
  }

  return (
    <div className="min-h-screen bg-brand-light pb-8">
      {/* Admin Header */}
      <header className="bg-brand-dark text-white px-4 py-5 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-gold rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-serif font-bold">HP</span>
            </div>
            <div>
              <h1 className="text-base font-serif">Huidkliniek Parkstad</h1>
              <p className="text-xs text-white/50">Admin Dashboard</p>
            </div>
          </div>
          <Link href="/" className="text-white/40 hover:text-white">
            <LogOut size={18} />
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5 page-enter">
        {/* AI Morning Briefing */}
        <div className="card bg-gradient-to-br from-brand-gold/5 to-brand-cream border-brand-gold/20">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={18} className="text-brand-gold" />
            <h2 className="font-serif text-brand-dark">Goedemorgen Joyce!</h2>
          </div>
          <div className="bg-white/60 rounded-xl p-4 text-sm text-brand-brown/80 leading-relaxed space-y-2">
            <p><strong>8 afspraken</strong> vandaag, waarvan <strong>3 nieuwe clienten</strong>.</p>
            <p><strong>Lisa van der Berg</strong> komt om 14:00 voor Level 3. Vorige keer had ze lichte irritatie - overweeg een kalmerende peeling of lagere intensiteit.</p>
            <p><strong>2 clienten</strong> moeten herinnerd worden voor herboeken: Jolanda Kusters (6 weken) en Anne de Vries (10 weken).</p>
            <p>PH Formula <strong>Exfo Cleanse</strong> voorraad is laag (4 stuks). 12 clienten gebruiken dit product.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="card text-center">
            <CalendarDays size={20} className="text-brand-gold mx-auto mb-1" />
            <p className="text-2xl font-serif text-brand-dark">{adminStats.appointments.today}</p>
            <p className="text-[10px] text-brand-brown/50">Vandaag</p>
          </div>
          <div className="card text-center">
            <Users size={20} className="text-brand-gold mx-auto mb-1" />
            <p className="text-2xl font-serif text-brand-dark">{adminStats.appointments.newClients}</p>
            <p className="text-[10px] text-brand-brown/50">Nieuw</p>
          </div>
          <div className="card text-center">
            <TrendingUp size={20} className="text-green-600 mx-auto mb-1" />
            <p className="text-2xl font-serif text-brand-dark">&euro;{(adminStats.revenue.current / 1000).toFixed(1)}k</p>
            <p className="text-[10px] text-green-600">+{adminStats.revenue.change}%</p>
          </div>
          <div className="card text-center">
            <Star size={20} className="text-brand-gold mx-auto mb-1" />
            <p className="text-2xl font-serif text-brand-dark">{adminStats.reviews.avgScore}</p>
            <p className="text-[10px] text-brand-brown/50">Reviews</p>
          </div>
        </div>

        {/* Revenue */}
        <div className="card">
          <h3 className="font-serif text-brand-dark mb-3">Omzet</h3>
          <div className="flex items-end gap-6">
            <div>
              <p className="text-xs text-brand-brown/40">Deze maand</p>
              <p className="text-2xl font-serif text-brand-dark">&euro;{adminStats.revenue.current.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-brand-brown/40">Vorige maand</p>
              <p className="text-lg text-brand-brown/50">&euro;{adminStats.revenue.previous.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-1 text-green-600 font-medium text-sm">
              <TrendingUp size={16} />
              +{adminStats.revenue.change}%
            </div>
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="card">
          <h3 className="font-serif text-brand-dark mb-3">Afspraken vandaag</h3>
          <div className="space-y-2">
            {adminStats.todayAppointments.map((apt, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${apt.isNew ? 'bg-brand-gold/5 border border-brand-gold/20' : 'bg-brand-light'}`}>
                <div className="text-center w-12 flex-shrink-0">
                  <p className="text-sm font-medium text-brand-dark">{apt.time}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-brand-dark truncate">{apt.client}</p>
                    {apt.isNew && <span className="text-[10px] bg-brand-gold text-white px-1.5 py-0.5 rounded-full">Nieuw</span>}
                  </div>
                  <p className="text-xs text-brand-brown/50">{apt.treatment} - {apt.therapist}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <h3 className="font-serif text-brand-dark mb-3">Meldingen</h3>
          <div className="space-y-2">
            {adminStats.notifications.map(n => {
              const Icon = priorityIcons[n.priority as keyof typeof priorityIcons]
              const colorClass = priorityColors[n.priority as keyof typeof priorityColors]
              return (
                <div key={n.id} className={`flex items-start gap-3 p-3 rounded-xl border ${colorClass}`}>
                  <Icon size={16} className="mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{n.message}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Client Search */}
        <div className="card">
          <h3 className="font-serif text-brand-dark mb-3">Clienten</h3>
          <div className="relative mb-3">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-brown/30" />
            <input
              type="text"
              placeholder="Zoek client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-brand-light border border-brand-cream focus:outline-none focus:ring-2 focus:ring-brand-gold/30 text-sm"
            />
          </div>
          <div className="space-y-2">
            {filteredClients.map(client => (
              <div key={client.id} className="flex items-center gap-3 p-3 rounded-xl bg-brand-light">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  client.status === 'active' ? 'bg-green-400' : client.status === 'overdue' ? 'bg-orange-400' : 'bg-gray-300'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-brand-dark">{client.name}</p>
                  <p className="text-xs text-brand-brown/50">{client.treatments} behandelingen - {client.notes}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-brand-brown/40">{client.lastVisit}</p>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    client.status === 'active' ? 'bg-green-100 text-green-700' : client.status === 'overdue' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {client.status === 'active' ? 'Actief' : client.status === 'overdue' ? 'Herinnering' : 'Inactief'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

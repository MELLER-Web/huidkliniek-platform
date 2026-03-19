'use client'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import { currentUser, treatments } from '@/data/mockData'
import { CalendarDays, MessageCircle, ShoppingBag, Sparkles, TrendingUp, Clock } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const lastScore = treatments[0].skinScore
  const firstScore = treatments[treatments.length - 1].skinScore

  return (
    <div className="min-h-screen bg-brand-light pb-20">
      <Header subtitle="Welkom terug" />

      <main className="max-w-lg mx-auto px-4 py-5 space-y-4 page-enter">
        {/* Greeting */}
        <div>
          <h2 className="text-xl font-serif text-brand-dark">Hoi Lisa! <span className="inline-block">&#128075;</span></h2>
          <p className="text-sm text-brand-brown/60 mt-0.5">Fijn je weer te zien</p>
        </div>

        {/* Next Appointment */}
        <div className="card bg-gradient-to-br from-brand-gold/10 to-brand-cream">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-brand-gold font-medium uppercase tracking-wide">Volgende afspraak</p>
              <p className="text-lg font-serif text-brand-dark mt-1">Donderdag 27 maart</p>
              <p className="text-sm text-brand-brown/70 mt-0.5">{currentUser.nextAppointment.time} - {currentUser.nextAppointment.treatment}</p>
              <p className="text-xs text-brand-brown/50 mt-1">Bij {currentUser.nextAppointment.therapist}</p>
            </div>
            <div className="w-12 h-12 bg-brand-gold/20 rounded-xl flex items-center justify-center">
              <CalendarDays size={24} className="text-brand-gold" />
            </div>
          </div>
        </div>

        {/* Skin Progress */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-brand-gold" />
            <p className="text-sm font-medium text-brand-dark">Jouw huidvoortgang</p>
          </div>
          <div className="flex items-end gap-4">
            <div className="flex-1">
              <div className="flex justify-between text-xs text-brand-brown/50 mb-1">
                <span>Score</span>
                <span className="text-brand-gold font-medium">{lastScore}/100</span>
              </div>
              <div className="w-full bg-brand-cream rounded-full h-3">
                <div className="bg-gradient-to-r from-brand-accent to-brand-gold h-3 rounded-full transition-all" style={{ width: `${lastScore}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
              <TrendingUp size={14} />
              +{lastScore - firstScore}
            </div>
          </div>
          <p className="text-xs text-brand-brown/50 mt-2">5 behandelingen in 6 maanden</p>
        </div>

        {/* Recent Treatment */}
        <div className="card">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={16} className="text-brand-accent" />
            <p className="text-sm font-medium text-brand-dark">Laatste behandeling</p>
          </div>
          <p className="text-sm text-brand-brown/70">{treatments[0].name}</p>
          <p className="text-xs text-brand-brown/50 mt-1">20 februari 2026 - {treatments[0].notes}</p>
        </div>

        {/* Treatment Plan */}
        <div className="card bg-brand-dark text-white">
          <p className="text-xs uppercase tracking-wide text-brand-gold">Jouw behandelplan</p>
          <p className="font-serif mt-1">{currentUser.plan}</p>
          <p className="text-xs text-white/50 mt-2">Volgende controle: na 3e Level 3 behandeling</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Link href="/chat" className="card text-center hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-brand-gold/10 rounded-xl mx-auto mb-2 flex items-center justify-center">
              <MessageCircle size={20} className="text-brand-gold" />
            </div>
            <p className="text-xs font-medium text-brand-dark">Chat</p>
          </Link>
          <Link href="/boeken" className="card text-center hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-brand-gold/10 rounded-xl mx-auto mb-2 flex items-center justify-center">
              <CalendarDays size={20} className="text-brand-gold" />
            </div>
            <p className="text-xs font-medium text-brand-dark">Boeken</p>
          </Link>
          <Link href="/producten" className="card text-center hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-brand-gold/10 rounded-xl mx-auto mb-2 flex items-center justify-center">
              <ShoppingBag size={20} className="text-brand-gold" />
            </div>
            <p className="text-xs font-medium text-brand-dark">Producten</p>
          </Link>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}

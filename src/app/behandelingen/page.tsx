'use client'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import { treatments, currentUser } from '@/data/mockData'
import { TrendingUp, Target } from 'lucide-react'

export default function BehandelingenPage() {
  return (
    <div className="min-h-screen bg-brand-light pb-20">
      <Header title="Behandelingen" subtitle="Jouw voortgang" />
      <main className="max-w-lg mx-auto px-4 py-5 space-y-5 page-enter">
        {/* Treatment Plan */}
        <div className="card bg-brand-dark text-white">
          <div className="flex items-center gap-2 mb-2">
            <Target size={16} className="text-brand-gold" />
            <p className="text-xs uppercase tracking-wide text-brand-gold">Jouw behandelplan</p>
          </div>
          <p className="font-serif text-lg">{currentUser.plan}</p>
          <p className="text-xs text-white/50 mt-2">Huidtype: {currentUser.skinType}</p>
        </div>

        {/* Progress Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-brand-dark">Huidscores</h3>
            <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
              <TrendingUp size={16} />
              +33 punten
            </div>
          </div>
          <div className="flex items-end gap-2 h-32">
            {[...treatments].reverse().map((t, i) => (
              <div key={t.id} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-brand-gold font-medium">{t.skinScore}</span>
                <div className="w-full bg-brand-cream rounded-t-lg relative" style={{ height: `${t.skinScore * 1.2}px` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-gold to-brand-accent rounded-t-lg opacity-80" />
                </div>
                <span className="text-[9px] text-brand-brown/40">#{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <h3 className="font-serif text-brand-dark px-1">Behandelgeschiedenis</h3>
        <div className="space-y-0">
          {treatments.map((t, i) => (
            <div key={t.id} className="flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full border-2 ${i === 0 ? 'bg-brand-gold border-brand-gold' : 'bg-white border-brand-brown/20'}`} />
                {i < treatments.length - 1 && <div className="w-0.5 flex-1 bg-brand-brown/10" />}
              </div>
              {/* Content */}
              <div className="card flex-1 mb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs bg-brand-gold/10 text-brand-gold px-2 py-0.5 rounded-full font-medium">Level {t.level}</span>
                    <p className="text-sm font-medium text-brand-dark mt-1">{t.name}</p>
                    <p className="text-xs text-brand-brown/50 mt-0.5">Bij {t.therapist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-brand-brown/40">{t.date}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="w-8 h-8 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                        <span className="text-xs font-medium text-brand-gold">{t.skinScore}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-brand-brown/60 mt-2 border-t border-brand-cream pt-2">{t.notes}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Before/After placeholder */}
        <div className="card">
          <h3 className="font-serif text-brand-dark mb-3">Voortgang in beeld</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-brand-cream rounded-xl h-40 flex items-center justify-center">
              <div className="text-center">
                <p className="text-xs text-brand-brown/40">September 2025</p>
                <p className="text-lg font-serif text-brand-brown/30 mt-1">Before</p>
                <p className="text-xs text-brand-brown/30">Score: 45</p>
              </div>
            </div>
            <div className="bg-brand-gold/10 rounded-xl h-40 flex items-center justify-center">
              <div className="text-center">
                <p className="text-xs text-brand-gold">Februari 2026</p>
                <p className="text-lg font-serif text-brand-gold mt-1">After</p>
                <p className="text-xs text-brand-gold">Score: 78</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-brand-brown/40 text-center mt-2">Foto&apos;s worden bij elke behandeling gemaakt</p>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}

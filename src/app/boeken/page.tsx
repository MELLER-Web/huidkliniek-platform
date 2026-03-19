'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import { availableSlots, treatmentLevels, therapists } from '@/data/mockData'
import { Check, ChevronRight } from 'lucide-react'

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedTherapist, setSelectedTherapist] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState(false)

  const selectedSlotData = availableSlots.find(s => s.date === selectedDate)
  const selectedLevelData = treatmentLevels.find(t => t.level === selectedLevel)

  if (confirmed) {
    return (
      <div className="min-h-screen bg-brand-light pb-20">
        <Header title="Afspraak bevestigd" />
        <div className="max-w-lg mx-auto px-4 py-12 text-center page-enter">
          <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Check size={32} className="text-green-600" />
          </div>
          <h2 className="text-xl font-serif text-brand-dark">Ingepland!</h2>
          <p className="text-sm text-brand-brown/60 mt-2">
            {selectedSlotData?.day} {selectedDate} om {selectedTime}
          </p>
          <p className="text-sm text-brand-brown/70 mt-1">{selectedLevelData?.name}</p>
          <p className="text-xs text-brand-brown/50 mt-1">Bij {selectedTherapist}</p>
          <p className="text-xs text-brand-brown/40 mt-6">Je ontvangt een bevestiging via WhatsApp</p>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-light pb-20">
      <Header title="Afspraak maken" />
      <main className="max-w-lg mx-auto px-4 py-5 space-y-4 page-enter">
        {/* Progress */}
        <div className="flex gap-2">
          {[1,2,3,4].map(s => (
            <div key={s} className={`h-1 flex-1 rounded-full ${s <= step ? 'bg-brand-gold' : 'bg-brand-cream'}`} />
          ))}
        </div>

        {/* Step 1: Treatment Level */}
        {step === 1 && (
          <div className="space-y-3">
            <h2 className="font-serif text-lg text-brand-dark">Kies je behandeling</h2>
            {treatmentLevels.map(t => (
              <button
                key={t.level}
                onClick={() => { setSelectedLevel(t.level); setStep(2) }}
                className={`card w-full text-left hover:shadow-md transition-shadow flex items-center justify-between ${selectedLevel === t.level ? 'ring-2 ring-brand-gold' : ''}`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-brand-gold/10 text-brand-gold px-2 py-0.5 rounded-full font-medium">Level {t.level}</span>
                    <span className="text-xs text-brand-brown/40">{t.duration}</span>
                  </div>
                  <p className="font-medium text-brand-dark mt-1 text-sm">{t.name}</p>
                  <p className="text-xs text-brand-brown/60 mt-0.5">{t.description}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-3">
                  <p className="text-lg font-serif text-brand-gold">&euro;{t.price}</p>
                  <ChevronRight size={16} className="text-brand-brown/30 ml-auto" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Date */}
        {step === 2 && (
          <div className="space-y-3">
            <h2 className="font-serif text-lg text-brand-dark">Kies een datum</h2>
            <div className="grid grid-cols-2 gap-2">
              {availableSlots.map(slot => (
                <button
                  key={slot.date}
                  onClick={() => { setSelectedDate(slot.date); setStep(3) }}
                  className={`card text-left hover:shadow-md transition-shadow ${selectedDate === slot.date ? 'ring-2 ring-brand-gold' : ''}`}
                >
                  <p className="text-sm font-medium text-brand-dark">{slot.day}</p>
                  <p className="text-xs text-brand-brown/50">{slot.date}</p>
                  <p className="text-xs text-brand-gold mt-1">{slot.slots.length} tijden beschikbaar</p>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(1)} className="text-sm text-brand-brown/50 hover:text-brand-brown">&larr; Terug</button>
          </div>
        )}

        {/* Step 3: Time */}
        {step === 3 && selectedSlotData && (
          <div className="space-y-3">
            <h2 className="font-serif text-lg text-brand-dark">Kies een tijd</h2>
            <p className="text-sm text-brand-brown/60">{selectedSlotData.day} {selectedDate}</p>
            <div className="grid grid-cols-3 gap-2">
              {selectedSlotData.slots.map(time => (
                <button
                  key={time}
                  onClick={() => { setSelectedTime(time); setStep(4) }}
                  className={`card text-center hover:shadow-md transition-shadow ${selectedTime === time ? 'ring-2 ring-brand-gold' : ''}`}
                >
                  <p className="text-sm font-medium text-brand-dark">{time}</p>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(2)} className="text-sm text-brand-brown/50 hover:text-brand-brown">&larr; Terug</button>
          </div>
        )}

        {/* Step 4: Therapist + Confirm */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-serif text-lg text-brand-dark">Kies je behandelaar</h2>
            <div className="space-y-2">
              {therapists.map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTherapist(t.name)}
                  className={`card w-full text-left hover:shadow-md transition-shadow flex items-center gap-3 ${selectedTherapist === t.name ? 'ring-2 ring-brand-gold' : ''}`}
                >
                  <div className="w-10 h-10 bg-brand-gold/10 rounded-full flex items-center justify-center">
                    <span className="text-brand-gold font-serif font-bold">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand-dark">{t.name}</p>
                    <p className="text-xs text-brand-brown/50">{t.role}</p>
                  </div>
                </button>
              ))}
            </div>

            {selectedTherapist && (
              <div className="card bg-brand-dark text-white mt-4">
                <p className="text-xs uppercase tracking-wide text-brand-gold mb-2">Overzicht</p>
                <p className="font-serif">{selectedLevelData?.name}</p>
                <p className="text-sm text-white/70 mt-1">{selectedSlotData?.day} {selectedDate} om {selectedTime}</p>
                <p className="text-sm text-white/70">Bij {selectedTherapist}</p>
                <p className="text-lg font-serif text-brand-gold mt-2">&euro;{selectedLevelData?.price}</p>
                <button onClick={() => setConfirmed(true)} className="btn-primary w-full mt-4">
                  Bevestig afspraak
                </button>
              </div>
            )}

            <button onClick={() => setStep(3)} className="text-sm text-brand-brown/50 hover:text-brand-brown">&larr; Terug</button>
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  )
}

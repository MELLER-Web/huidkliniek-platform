'use client'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import { currentUser, treatments } from '@/data/mockData'
import { User, Calendar, Phone, Mail, Heart, Clock, ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default function ProfielPage() {
  return (
    <div className="min-h-screen bg-brand-light pb-20">
      <Header title="Mijn Profiel" />
      <main className="max-w-lg mx-auto px-4 py-5 space-y-4 page-enter">
        {/* Profile Card */}
        <div className="card text-center">
          <div className="w-20 h-20 bg-brand-gold/10 rounded-full mx-auto mb-3 flex items-center justify-center">
            <User size={32} className="text-brand-gold" />
          </div>
          <h2 className="font-serif text-lg text-brand-dark">{currentUser.name}</h2>
          <p className="text-xs text-brand-brown/50">Client sinds september 2025</p>
        </div>

        {/* Info */}
        <div className="card space-y-3">
          <div className="flex items-center gap-3">
            <Mail size={16} className="text-brand-brown/40" />
            <span className="text-sm text-brand-dark">{currentUser.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={16} className="text-brand-brown/40" />
            <span className="text-sm text-brand-dark">{currentUser.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <Heart size={16} className="text-brand-brown/40" />
            <span className="text-sm text-brand-dark">{currentUser.skinType}</span>
          </div>
          <div className="flex items-center gap-3">
            <Calendar size={16} className="text-brand-brown/40" />
            <span className="text-sm text-brand-dark">{currentUser.plan}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card text-center">
            <p className="text-2xl font-serif text-brand-gold">{treatments.length}</p>
            <p className="text-[10px] text-brand-brown/50">Behandelingen</p>
          </div>
          <div className="card text-center">
            <p className="text-2xl font-serif text-brand-gold">{treatments[0].skinScore}</p>
            <p className="text-[10px] text-brand-brown/50">Huidscore</p>
          </div>
          <div className="card text-center">
            <p className="text-2xl font-serif text-brand-gold">6</p>
            <p className="text-[10px] text-brand-brown/50">Maanden actief</p>
          </div>
        </div>

        {/* Links */}
        <div className="space-y-2">
          <Link href="/behandelingen" className="card flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <Clock size={18} className="text-brand-gold" />
              <span className="text-sm text-brand-dark">Behandelgeschiedenis</span>
            </div>
            <ChevronRight size={16} className="text-brand-brown/30" />
          </Link>
        </div>

        {/* Logout */}
        <Link href="/" className="block text-center text-sm text-brand-brown/40 hover:text-brand-brown mt-4">
          Uitloggen
        </Link>
      </main>
      <BottomNav />
    </div>
  )
}

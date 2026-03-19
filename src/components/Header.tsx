'use client'

export default function Header({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <header className="bg-white border-b border-brand-cream px-4 py-4 sticky top-0 z-40">
      <div className="max-w-lg mx-auto flex items-center gap-3">
        <div className="w-9 h-9 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-serif font-bold">HP</span>
        </div>
        <div>
          <h1 className="text-base font-serif text-brand-dark leading-tight">{title || 'Huidkliniek Parkstad'}</h1>
          {subtitle && <p className="text-xs text-brand-brown/50">{subtitle}</p>}
        </div>
      </div>
    </header>
  )
}

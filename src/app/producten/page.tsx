'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import { products } from '@/data/mockData'
import { ShoppingCart, Bell, Star, X } from 'lucide-react'

export default function ProductenPage() {
  const [cart, setCart] = useState<{ id: string; qty: number }[]>([])
  const [showCart, setShowCart] = useState(false)
  const recommended = products.filter(p => p.recommended)
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0)
  const totalPrice = cart.reduce((sum, c) => {
    const product = products.find(p => p.id === c.id)
    return sum + (product?.price || 0) * c.qty
  }, 0)

  const addToCart = (id: string) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === id)
      if (existing) return prev.map(c => c.id === id ? { ...c, qty: c.qty + 1 } : c)
      return [...prev, { id, qty: 1 }]
    })
  }

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(c => c.id !== id))
  }

  return (
    <div className="min-h-screen bg-brand-light pb-20">
      <Header title="Producten" subtitle="PH Formula" />
      <main className="max-w-lg mx-auto px-4 py-5 space-y-5 page-enter">
        {/* Cart button */}
        {totalItems > 0 && (
          <button onClick={() => setShowCart(!showCart)} className="card w-full flex items-center justify-between bg-brand-gold text-white">
            <div className="flex items-center gap-2">
              <ShoppingCart size={18} />
              <span className="text-sm font-medium">{totalItems} product{totalItems > 1 ? 'en' : ''} in winkelmandje</span>
            </div>
            <span className="font-serif">&euro;{totalPrice}</span>
          </button>
        )}

        {/* Cart detail */}
        {showCart && (
          <div className="card space-y-2">
            {cart.map(c => {
              const product = products.find(p => p.id === c.id)
              if (!product) return null
              return (
                <div key={c.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-brand-dark">{product.name} x{c.qty}</p>
                    <p className="text-xs text-brand-brown/50">&euro;{product.price * c.qty}</p>
                  </div>
                  <button onClick={() => removeFromCart(c.id)} className="text-brand-brown/30 hover:text-red-500">
                    <X size={16} />
                  </button>
                </div>
              )
            })}
            <button className="btn-primary w-full mt-3 text-sm">Bestellen</button>
          </div>
        )}

        {/* Recommended */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Star size={16} className="text-brand-gold" />
            <h2 className="font-serif text-brand-dark">Aanbevolen voor jou</h2>
          </div>
          <div className="space-y-3">
            {recommended.map(product => (
              <div key={product.id} className="card flex items-center gap-4">
                <div className="w-16 h-16 bg-brand-cream rounded-xl flex items-center justify-center flex-shrink-0 relative">
                  <span className="text-xs font-serif text-brand-brown/40">PH</span>
                  {product.runningLow && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                      <Bell size={10} className="text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-brand-dark truncate">{product.name}</p>
                  <p className="text-xs text-brand-brown/50 mt-0.5">{product.description}</p>
                  {product.runningLow && (
                    <p className="text-xs text-orange-500 font-medium mt-1">Bijna op - tijd om bij te bestellen!</p>
                  )}
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-serif text-brand-gold">&euro;{product.price}</p>
                  <button onClick={() => addToCart(product.id)} className="text-xs bg-brand-gold/10 text-brand-gold px-3 py-1 rounded-lg mt-1 hover:bg-brand-gold hover:text-white transition-colors">
                    + Bestel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All products */}
        <div>
          <h2 className="font-serif text-brand-dark mb-3">Alle producten</h2>
          <div className="grid grid-cols-2 gap-3">
            {products.map(product => (
              <div key={product.id} className="card relative">
                {product.runningLow && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                    <Bell size={10} className="text-white" />
                  </div>
                )}
                <div className="w-full h-24 bg-brand-cream rounded-xl mb-3 flex items-center justify-center">
                  <span className="text-sm font-serif text-brand-brown/30">PH Formula</span>
                </div>
                <p className="text-xs font-medium text-brand-dark leading-tight">{product.name}</p>
                <p className="text-[10px] text-brand-brown/40 mt-0.5">{product.category}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="font-serif text-brand-gold">&euro;{product.price}</p>
                  <button onClick={() => addToCart(product.id)} className="text-[10px] bg-brand-gold text-white px-2 py-1 rounded-lg hover:bg-brand-accent transition-colors">
                    + Bestel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}

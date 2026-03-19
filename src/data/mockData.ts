export const currentUser = {
  id: '1',
  name: 'Lisa van der Berg',
  email: 'lisa@example.com',
  phone: '+31 6 12345678',
  since: '2025-09-15',
  skinType: 'Gecombineerd, gevoelig',
  plan: 'Level 3 elke 4-6 weken',
  nextAppointment: {
    date: '2026-03-27',
    time: '14:00',
    treatment: 'Level 3 - Intensieve huidverbetering',
    therapist: 'Joyce',
  },
}

export const clients = [
  { id: '1', name: 'Lisa van der Berg', phone: '+31 6 12345678', lastVisit: '2026-02-20', nextVisit: '2026-03-27', status: 'active', treatments: 5, notes: 'Vorige keer lichte irritatie bij Level 3' },
  { id: '2', name: 'Jolanda Kusters', phone: '+31 6 23456789', lastVisit: '2026-02-01', nextVisit: null, status: 'overdue', treatments: 8, notes: '6 weken niet geboekt - herinnering sturen' },
  { id: '3', name: 'Sophie Willems', phone: '+31 6 34567890', lastVisit: '2026-03-15', nextVisit: '2026-04-12', status: 'active', treatments: 3, notes: 'Nieuw behandeltraject, acne' },
  { id: '4', name: 'Maria Hendricks', phone: '+31 6 45678901', lastVisit: '2026-03-18', nextVisit: '2026-04-15', status: 'active', treatments: 12, notes: 'Trouwe klant, pigmentbehandeling' },
  { id: '5', name: 'Anne de Vries', phone: '+31 6 56789012', lastVisit: '2026-01-10', nextVisit: null, status: 'inactive', treatments: 2, notes: 'Heeft nog niet herboekt na consult' },
]

export const treatments = [
  { id: '1', date: '2026-02-20', level: 3, name: 'Intensieve huidverbetering', therapist: 'Joyce', notes: 'Goede reactie, lichte roodheid na behandeling', skinScore: 78 },
  { id: '2', date: '2026-01-16', level: 3, name: 'Intensieve huidverbetering', therapist: 'Joyce', notes: 'Huid reageert goed op Level 3', skinScore: 72 },
  { id: '3', date: '2025-12-12', level: 2, name: 'Huidverbetering Plus', therapist: 'Romy', notes: 'Upgrade naar Level 3 besproken', skinScore: 65 },
  { id: '4', date: '2025-11-07', level: 2, name: 'Huidverbetering Plus', therapist: 'Joyce', notes: 'Mooie verbetering zichtbaar', skinScore: 58 },
  { id: '5', date: '2025-09-28', level: 1, name: 'Basishuidverbetering', therapist: 'Joyce', notes: 'Eerste behandeling na consult + Observ scan', skinScore: 45 },
]

export const treatmentLevels = [
  { level: 1, name: 'Basishuidverbetering', price: 109, description: 'Reiniging, peeling op maat, masker en LED-therapie. Ideaal als kennismaking.', duration: '60 min' },
  { level: 2, name: 'Huidverbetering Plus', price: 139, description: 'Level 1 + intensievere peeling en gespecialiseerd serum. Voor zichtbaar resultaat.', duration: '75 min' },
  { level: 3, name: 'Intensieve huidverbetering', price: 159, description: 'Level 2 + microneedling (SkinPen) of plasma behandeling. Maximaal resultaat.', duration: '90 min' },
  { level: 4, name: 'Premium huidverbetering', price: 225, description: 'Het complete pakket: microneedling, Salmon DNA skinbooster, Dermalux LED en luxe afwerking.', duration: '120 min' },
]

export const products = [
  { id: '1', name: 'PH Formula Exfo Cleanse', price: 45, image: null, description: 'Milde exfolierende reiniger voor dagelijks gebruik', category: 'Reiniging', recommended: true, runningLow: true, stock: 4 },
  { id: '2', name: 'PH Formula C.R.E.A.M.', price: 65, image: null, description: 'Anti-aging dagcreme met vitamine C, retinol en hyaluronzuur', category: 'Verzorging', recommended: true, runningLow: false, stock: 12 },
  { id: '3', name: 'PH Formula A.C. Active Cleanser', price: 39, image: null, description: 'Actieve cleanser voor onzuivere en acnegevoelige huid', category: 'Reiniging', recommended: false, runningLow: false, stock: 8 },
  { id: '4', name: 'PH Formula Recovery Cream', price: 52, image: null, description: 'Herstellende creme na peelings en behandelingen', category: 'Nazorg', recommended: true, runningLow: false, stock: 15 },
  { id: '5', name: 'PH Formula UV Protect SPF50', price: 38, image: null, description: 'Dagelijkse zonnebescherming, licht getint', category: 'Bescherming', recommended: true, runningLow: false, stock: 20 },
  { id: '6', name: 'PH Formula Vita C Serum', price: 72, image: null, description: 'Krachtig vitamine C serum voor stralende huid', category: 'Serum', recommended: false, runningLow: true, stock: 3 },
]

export const chatMessages = [
  { id: '1', sender: 'agent', text: 'Hoi Lisa! Je laatste Level 3 behandeling was 5 weken geleden. Zal ik je volgende inplannen? Donderdag 14:00 of vrijdag 10:00 zijn beschikbaar.', time: '09:15' },
  { id: '2', sender: 'user', text: 'Vrijdag graag', time: '09:18' },
  { id: '3', sender: 'agent', text: 'Top, ingepland! \ud83d\udcc5 Vrijdag 28 maart om 10:00 bij Joyce.\n\nJe PH Formula Exfo Cleanse is trouwens bijna op als ik het goed inschat. Zal ik een nieuwe klaarzetten bij je afspraak?', time: '09:18' },
  { id: '4', sender: 'user', text: 'Ja doe maar', time: '09:20' },
  { id: '5', sender: 'agent', text: 'Geregeld! Exfo Cleanse (\u20ac45) staat klaar bij je afspraak. Tot vrijdag! \ud83d\udc86\u200d\u2640\ufe0f', time: '09:20' },
]

export const availableSlots = [
  { date: '2026-03-24', day: 'Maandag', slots: ['09:00', '10:30', '13:00', '15:30'] },
  { date: '2026-03-25', day: 'Dinsdag', slots: ['09:00', '11:00', '14:00'] },
  { date: '2026-03-26', day: 'Woensdag', slots: ['10:00', '13:30', '16:00'] },
  { date: '2026-03-27', day: 'Donderdag', slots: ['09:00', '14:00', '16:30'] },
  { date: '2026-03-28', day: 'Vrijdag', slots: ['09:00', '10:00', '11:30'] },
  { date: '2026-03-31', day: 'Maandag', slots: ['09:00', '10:30', '14:00', '15:30'] },
  { date: '2026-04-01', day: 'Dinsdag', slots: ['09:00', '11:00', '13:00', '15:00'] },
  { date: '2026-04-02', day: 'Woensdag', slots: ['10:00', '14:00', '16:00'] },
  { date: '2026-04-03', day: 'Donderdag', slots: ['09:00', '11:30', '14:00'] },
  { date: '2026-04-04', day: 'Vrijdag', slots: ['09:00', '10:00', '13:00'] },
]

export const therapists = [
  { id: '1', name: 'Joyce', role: 'Huidtherapeut & Eigenaar', available: true },
  { id: '2', name: 'Romy', role: 'Huidtherapeut', available: true },
  { id: '3', name: 'Eline', role: 'Skin Coach', available: true },
]

export const adminStats = {
  revenue: { current: 12450, previous: 10200, change: 22 },
  appointments: { today: 8, week: 32, newClients: 3 },
  reviews: { sent: 3, received: 2, avgScore: 4.8 },
  notifications: [
    { id: '1', type: 'overdue', message: 'Jolanda Kusters heeft 6 weken niet geboekt', priority: 'high' },
    { id: '2', type: 'stock', message: 'PH Formula Exfo Cleanse voorraad laag (4 stuks)', priority: 'medium' },
    { id: '3', type: 'stock', message: 'PH Formula Vita C Serum voorraad laag (3 stuks)', priority: 'medium' },
    { id: '4', type: 'review', message: '3 review verzoeken uitgestuurd, 2 ontvangen', priority: 'low' },
    { id: '5', type: 'overdue', message: 'Anne de Vries heeft niet herboekt na consult (10 weken)', priority: 'high' },
    { id: '6', type: 'reminder', message: 'Lisa van der Berg - vorige keer lichte irritatie, overweeg kalmerende peeling', priority: 'info' },
  ],
  todayAppointments: [
    { time: '09:00', client: 'Sophie Willems', treatment: 'Level 2', therapist: 'Romy', isNew: false },
    { time: '09:30', client: 'Nieuwe client - Anouk Bakker', treatment: 'Consult + Observ', therapist: 'Joyce', isNew: true },
    { time: '10:30', client: 'Maria Hendricks', treatment: 'Level 3 - Pigment', therapist: 'Joyce', isNew: false },
    { time: '11:30', client: 'Nieuwe client - Femke de Jong', treatment: 'Consult', therapist: 'Eline', isNew: true },
    { time: '13:00', client: 'Birgit Smeets', treatment: 'Level 2', therapist: 'Romy', isNew: false },
    { time: '14:00', client: 'Lisa van der Berg', treatment: 'Level 3', therapist: 'Joyce', isNew: false },
    { time: '15:00', client: 'Nieuwe client - Nadia El Amrani', treatment: 'Consult + Observ', therapist: 'Joyce', isNew: true },
    { time: '16:00', client: 'Karen Wolters', treatment: 'Level 4 - Premium', therapist: 'Joyce', isNew: false },
  ],
}

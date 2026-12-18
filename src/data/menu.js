export const img = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const srcSet = (id) => [480, 800, 1200, 1600].map((w) => `${img(id, w)} ${w}w`).join(', ')

export const PH = {
  roaster: 'photo-1607681034540-2c46cc71896d',
  roaster2: 'photo-1561986810-4f3ba2f46ceb',
  grinder: 'photo-1573628684835-ca186702bbde',
  pouch: 'photo-1790861286814-0fcb8ed0a4c9',
  cup: 'photo-1495474472287-4d71bcdd2085',
  latte: 'photo-1509042239860-f550ce710b93',
  beansCup: 'photo-1511920170033-f8396924c348',
  topCup: 'photo-1447933601403-0c6688de566e',
  shop: 'photo-1442512595331-e89e73853f31',
  interior: 'photo-1501339847302-ac426a4a7cbb',
  interior2: 'photo-1554118811-1e0d58224f24',
  beans: 'photo-1559056199-641a0ac8b55e',
  coffee: 'photo-1514432324607-a09d9b4aefdd',
  iced: 'photo-1461023058943-07fcbe16d735',
  iced2: 'photo-1517701604599-bb29b565090c',
  art: 'photo-1541167760496-1628856ab772',
  cappuccino: 'photo-1572442388796-11668a67e53d',
  coldbrew: 'photo-1485808191679-5f86510681a2',
  croissant: 'photo-1555507036-ab1f4038808a',
  bread: 'photo-1509440159596-0249088772ff',
  donut: 'photo-1551024601-bec78aea704b',
  barista: 'photo-1504630083234-14187a9df0f5',
  cafe: 'photo-1521017432531-fbd92d768814',
  cafe2: 'photo-1453614512568-c4024d13c247',
  matcha: 'photo-1515823064-d6e0c04616a7',
  matcha2: 'photo-1536256263959-770b48d82b0a',
  cookies: 'photo-1558961363-fa8fdf82db35',
  dessert: 'photo-1488477181946-6428a0291777',
  pour: 'photo-1497935586351-b67a49e012bf',
}

export const CATEGORIES = [
  { id: 'hot', label: 'Hot', model: 'cup' },
  { id: 'iced', label: 'Iced', model: 'iced' },
  { id: 'tea', label: 'Matcha & Tea', model: 'glass' },
  { id: 'bakery', label: 'Bakery', model: 'croissant' },
]

const m = (id, name, cat, price, img, desc, tags = []) => ({ id, name, cat, price, img, desc, tags })

export const menu = [
  m('espresso', 'Espresso', 'hot', 3.2, PH.topCup, 'Double shot of our Kiln House blend.', ['Signature']),
  m('flat-white', 'Flat White', 'hot', 4.6, PH.art, 'Velvet milk, ristretto shots.', ['Popular']),
  m('cappuccino', 'Cappuccino', 'hot', 4.4, PH.cappuccino, 'Equal parts espresso, milk and foam.'),
  m('pour-over', 'Pour Over', 'hot', 5.5, PH.pour, 'Single origin, brewed to order.', ['Single origin']),
  m('ember-mocha', 'Ember Mocha', 'hot', 5.2, PH.latte, 'Dark chocolate, smoked sea salt.', ['New']),
  m('cold-brew', 'Cold Brew', 'iced', 4.8, PH.coldbrew, 'Steeped 18 hours. Smooth and bold.', ['Popular']),
  m('iced-latte', 'Iced Latte', 'iced', 5.0, PH.iced, 'Espresso over milk and ice.'),
  m('tonic', 'Espresso Tonic', 'iced', 5.4, PH.iced2, 'Bright espresso, tonic, orange peel.', ['New']),
  m('matcha-latte', 'Matcha Latte', 'tea', 5.2, PH.matcha, 'Ceremonial grade, oat milk.', ['Popular']),
  m('iced-matcha', 'Iced Matcha', 'tea', 5.4, PH.matcha2, 'Whisked matcha over ice.'),
  m('chai', 'Spiced Chai', 'tea', 4.6, PH.cup, 'House chai, steamed milk.'),
  m('croissant', 'Butter Croissant', 'bakery', 3.8, PH.croissant, 'Laminated in-house daily.', ['Popular']),
  m('sourdough', 'Sourdough Toast', 'bakery', 6.5, PH.bread, 'Cultured butter, sea salt.'),
  m('cookie', 'Brown Butter Cookie', 'bakery', 3.2, PH.cookies, 'Dark chocolate, flaky salt.'),
  m('donut', 'Glazed Donut', 'bakery', 3.6, PH.donut, 'Brioche dough, vanilla glaze.'),
]

export const SIZES = [
  { value: 'S', label: 'Small · 8oz', add: 0 },
  { value: 'M', label: 'Medium · 12oz', add: 0.6 },
  { value: 'L', label: 'Large · 16oz', add: 1.1 },
]
export const MILKS = ['Whole', 'Oat', 'Almond', 'Skim', 'None']
export const EXTRAS = [
  { value: 'shot', label: 'Extra shot', add: 0.9 },
  { value: 'vanilla', label: 'Vanilla syrup', add: 0.6 },
  { value: 'caramel', label: 'Caramel', add: 0.6 },
]

export const beans = [
  { id: 'kiln-house', img: 'photo-1675306408031-a9aad9f23308', name: 'Kiln House', origin: 'Brazil · Colombia', roast: 'Medium', notes: ['Cocoa', 'Hazelnut', 'Caramel'], price: 18, color: '#d98e4a', score: 85 },
  { id: 'yirgacheffe', img: 'photo-1540965555-ef9a836372ed', name: 'Yirgacheffe', origin: 'Ethiopia', roast: 'Light', notes: ['Jasmine', 'Bergamot', 'Peach'], price: 22, color: '#c9b26a', score: 89 },
  { id: 'huila', img: 'photo-1587734195503-904fca47e0e9', name: 'Huila Reserve', origin: 'Colombia', roast: 'Medium', notes: ['Red apple', 'Panela', 'Orange'], price: 21, color: '#b85c3c', score: 87 },
  { id: 'ember-dark', img: 'photo-1683309137827-1d7dc7ed7649', name: 'Ember Dark', origin: 'Sumatra', roast: 'Dark', notes: ['Smoke', 'Molasses', 'Cedar'], price: 19, color: '#5a3e2e', score: 84 },
  { id: 'nyeri', img: 'photo-1692296113053-76f240e5ce33', name: 'Nyeri AA', origin: 'Kenya', roast: 'Light', notes: ['Blackcurrant', 'Grapefruit', 'Honey'], price: 24, color: '#8e3b46', score: 90 },
  { id: 'antigua', img: 'photo-1612487458970-564127ec86f5', name: 'Antigua', origin: 'Guatemala', roast: 'Medium', notes: ['Milk chocolate', 'Almond', 'Plum'], price: 20, color: '#7c8a5a', score: 86 },
  { id: 'decaf', img: 'photo-1524350876685-274059332603', name: 'Night Shift Decaf', origin: 'Mexico', roast: 'Medium', notes: ['Toffee', 'Walnut', 'Cocoa'], price: 19, color: '#4d6378', score: 84 },
  { id: 'espresso-blend', img: 'photo-1625021659159-f63f546d74a7', name: 'Forge Espresso', origin: 'Brazil · Ethiopia', roast: 'Medium-Dark', notes: ['Dark cherry', 'Fudge', 'Spice'], price: 20, color: '#2a1c14', score: 86 },
]
export const GRINDS = ['Whole bean', 'Espresso', 'Moka pot', 'Pour over', 'French press']
export const BAG_SIZES = [
  { value: '250g', label: '250g', mult: 1 },
  { value: '500g', label: '500g', mult: 1.8 },
  { value: '1kg', label: '1kg', mult: 3.2 },
]

export const origins = [
  { name: 'Ethiopia', lat: 9, lon: 39, note: 'Floral, bright', img: 'photo-1775434657007-549ae5d21bd4', region: 'Yirgacheffe', altitude: '1,950 m', process: 'Washed' },
  { name: 'Kenya', lat: 0, lon: 37.5, note: 'Juicy, berry', img: 'photo-1515694590185-73647ba02c10', region: 'Nyeri', altitude: '1,800 m', process: 'Double washed' },
  { name: 'Colombia', lat: 4.5, lon: -74, note: 'Sweet, balanced', img: 'photo-1633437805600-2c58bf56663c', region: 'Huila', altitude: '1,700 m', process: 'Washed' },
  { name: 'Guatemala', lat: 15, lon: -90, note: 'Chocolate, nutty', img: 'photo-1559556064-4161b6be179b', region: 'Huehuetenango', altitude: '1,650 m', process: 'Washed' },
  { name: 'Brazil', lat: -15, lon: -47, note: 'Nutty, low acid', img: 'photo-1762686852371-763b689910b2', region: 'Cerrado Mineiro', altitude: '1,100 m', process: 'Natural' },
  { name: 'Sumatra', lat: 0, lon: 101, note: 'Earthy, heavy', img: 'photo-1772228616071-aa344913b93e', region: 'Aceh', altitude: '1,500 m', process: 'Wet hulled' },
]

export const locations = [
  { id: 'soho', name: 'Soho', addr: '41 Greek St, London', hours: '7:00 – 18:00', img: PH.interior },
  { id: 'shoreditch', name: 'Shoreditch', addr: '12 Redchurch St, London', hours: '7:30 – 19:00', img: PH.cafe },
  { id: 'notting', name: 'Notting Hill', addr: '88 Portobello Rd, London', hours: '8:00 – 17:00', img: PH.interior2 },
]

export const TIMES = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00']

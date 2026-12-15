import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

type Lang = 'en' | 'id'
const WA = 'https://wa.me/6282324164965'
const MAIL = 'mailto:reziipn@gmail.com'

function ZeerpLogo({ className = '' }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="56" height="40" viewBox="0 0 56 40" fill="none" role="img" aria-label="zeerp logo">
      <g>
        <path d="M43 0C50.1797 6.44277e-07 56 5.8203 56 13C56 20.1797 50.1797 26 43 26H34.4844L48.4844 40H31.5156L15.7578 24.2422C14.672 23.1564 14 21.6569 14 20C14 16.6863 16.6863 14 20 14H43C43.5523 14 44 13.5523 44 13C44 12.4477 43.5523 12 43 12H20C15.5817 12 12 15.5817 12 20C12 22.3901 13.0482 24.5347 14.71 26H14.6875L28.6875 40H20C8.95431 40 0 31.0457 0 20C0 8.95431 8.9543 0 20 0H43Z" fill="#ffffff" />
        <path d="M56 28V40H51.3125L39.3125 28H56Z" fill="#ffffff" />
      </g>
    </svg>
  )
}

const T = {
  en: {
    back: '← Back to Portfolio', talk: 'Talk to me', explore: 'Explore zeerp',
    role: 'Custom web apps · ERP · Dashboards',
    heroA: 'Systems that run', heroB: 'your factory.',
    heroSub: 'I build custom ERP, dashboards and internal tools. This is zeerp — built for a real garment factory, used on a real production floor.',
    heroMeta: ['16 modules', '10 roles', '6 production lines', '1 source of truth'],
    showcaseIdx: '01 — Product tour', showcaseH: 'Inside zeerp.', demo: 'Demo data',
    showcaseSub: 'Click through the modules. This is a working miniature of the real system — filters, tabs and charts react, just like the floor sees it.',
    whyIdx: '02 — Why zeerp', whyH: 'Built from the floor, not from a template.',
    customIdx: '03 — Custom build', customH: 'zeerp is the foundation. Yours can be different.',
    customSub: 'Your business has its own process. I adapt zeerp to it — or build a new system from scratch around how your team already works.',
    price: 'Custom systems starting from Rp10M, scoped to your modules and timeline.',
    contactIdx: '04 — Contact', contactH: "Let's build your system.",
    contactSub: 'Tell me your process. I will reply with honest scope, modules and timeline — no hype.',
    waBtn: 'WhatsApp', mailBtn: 'reziipn@gmail.com',
    steps: [['Tell me your process', 'How orders, stock and production move today — spreadsheets and all.'], ['Modules & timeline', 'I propose exactly what to build first, what it costs, and how long it takes.'], ['Built, tested, handed over', 'Your team trained per department, data in, system live.']],
    canBuild: ['Garment & factory ERP', 'Production dashboards', 'Inventory & warehouse', 'Internal tools', 'Reports & Excel export', 'Role-based access'],
    why: [['Real factory workflow', 'Order → BOM → cutting → sewing → QC → finished goods → delivery note → invoice. The chain zeerp was born in.'], ['Easy for operators', 'Big touch targets, colour per order, hourly input in seconds. If the line cannot use it, it does not ship.'], ['Live dashboards', 'Target vs actual per line and per order, efficiency from SMV, stuck points named — not guessed.'], ['Excel-ready reports', 'Period reports per order and per line, formatted and print-ready. Finance keeps its spreadsheets; data stays live.']],
    modules: ['Login & roles', 'Dashboard', 'Orders & BOM', 'Purchasing', 'Warehouse', 'Hourly production', 'Production report', 'Traceability'],
    modDesc: [
      'Ten roles, one login. Each department sees exactly its work — nothing more.',
      'The whole factory on one screen: orders, output, efficiency, QC.',
      'Every order carries its bill of materials, colours and deadline.',
      'Purchase orders to suppliers, with status from draft to received.',
      'Stock in, stock out, balance per rack — always current.',
      'Output per line, per hour. Target vs actual, efficiency from SMV.',
      'Any date range, per order or per line — exported to neat Excel.',
      'Follow one order from fabric roll to finished goods.',
    ],
    modBullets: [
      ['Admin, manager, merchandiser, PPIC', 'Warehouse, cutting, production, QC, FG', 'Row-level security per role'],
      ['KPI cards that count up live', 'Revenue vs purchasing chart', 'Stuck-point alerts per department'],
      ['BOM per style, needs per piece', 'Colour variants tracked downstream', 'Progress per department'],
      ['PO with tax handled correctly', 'Supplier & due-date tracking', 'Goods-in linked to stock'],
      ['Per-rack locations & stock cards', 'Material categories for customs', 'Leftover / sisa tracked too'],
      ['SMV from your IE team', 'EFF = SMV × output ÷ minutes', 'Close the day in one tap'],
      ['This month / last month presets', 'Per order and per line sheets', 'Presentation-ready formatting'],
      ['Material → cutting → sewing → QC', 'Every movement timestamped', 'Audit any order in seconds'],
    ],
  },
  id: {
    back: '← Kembali ke Portfolio', talk: 'Hubungi saya', explore: 'Jelajahi zeerp',
    role: 'Web app custom · ERP · Dashboard',
    heroA: 'Sistem yang menjalankan', heroB: 'pabrik Anda.',
    heroSub: 'Saya membangun ERP custom, dashboard, dan tools internal. Ini zeerp — dibangun untuk pabrik garmen sungguhan, dipakai di lantai produksi sungguhan.',
    heroMeta: ['16 modul', '10 role', '6 line produksi', '1 sumber kebenaran'],
    showcaseIdx: '01 — Tur produk', showcaseH: 'Di dalam zeerp.', demo: 'Data demo',
    showcaseSub: 'Klik modulnya. Ini miniatur zeerp yang bekerja — filter, tab, dan grafiknya bereaksi, seperti yang dilihat lantai produksi.',
    whyIdx: '02 — Kenapa zeerp', whyH: 'Dibangun dari lantai produksi, bukan template.',
    customIdx: '03 — Bangun custom', customH: 'zeerp fondasinya. Punya Anda bisa berbeda.',
    customSub: 'Bisnis Anda punya proses sendiri. Saya adaptasikan zeerp ke proses itu — atau bangun sistem baru dari nol mengikuti cara tim Anda bekerja.',
    price: 'Sistem custom mulai dari Rp10 jutaan, disesuaikan modul dan timeline Anda.',
    contactIdx: '04 — Kontak', contactH: 'Mari bangun sistem Anda.',
    contactSub: 'Ceritakan proses Anda. Saya balas dengan scope, modul, dan timeline yang jujur — tanpa hype.',
    waBtn: 'WhatsApp', mailBtn: 'reziipn@gmail.com',
    steps: [['Ceritakan proses Anda', 'Bagaimana order, stok, dan produksi berjalan hari ini — termasuk Excel-nya.'], ['Modul & timeline', 'Saya usulkan apa yang dibangun duluan, biayanya, dan berapa lama.'], ['Dibangun, diuji, diserahkan', 'Tim dilatih per departemen, data masuk, sistem live.']],
    canBuild: ['ERP garmen & pabrik', 'Dashboard produksi', 'Inventory & gudang', 'Tools internal', 'Laporan & export Excel', 'Akses per role'],
    why: [['Alur pabrik sungguhan', 'Order → BOM → cutting → jahit → QC → barang jadi → surat jalan → invoice. Rantai tempat zeerp lahir.'], ['Mudah untuk operator', 'Target sentuh besar, warna per order, input per jam dalam hitungan detik. Kalau line tidak bisa pakai, tidak dirilis.'], ['Dashboard live', 'Target vs aktual per line dan per order, efisiensi dari SMV, titik macet disebut namanya — bukan ditebak.'], ['Laporan siap Excel', 'Laporan periode per order dan per line, terformat dan siap cetak. Finance tetap pegang spreadsheet; data tetap live.']],
    modules: ['Login & role', 'Dashboard', 'Order & BOM', 'Pembelian', 'Gudang', 'Produksi per jam', 'Laporan produksi', 'Traceability'],
    modDesc: [
      'Sepuluh role, satu login. Tiap departemen melihat pekerjaannya saja — tidak lebih.',
      'Seluruh pabrik dalam satu layar: order, output, efisiensi, QC.',
      'Setiap order membawa BOM, warna, dan deadline-nya.',
      'Purchase order ke supplier, status dari draft sampai diterima.',
      'Barang masuk, keluar, saldo per rak — selalu terkini.',
      'Output per line, per jam. Target vs aktual, efisiensi dari SMV.',
      'Rentang tanggal berapa pun, per order atau per line — export Excel rapi.',
      'Ikuti satu order dari roll kain sampai barang jadi.',
    ],
    modBullets: [
      ['Admin, manager, merchandiser, PPIC', 'Gudang, cutting, produksi, QC, FG', 'Keamanan baris data per role'],
      ['Kartu KPI menghitung live', 'Grafik pendapatan vs pembelian', 'Peringatan titik macet per departemen'],
      ['BOM per style, kebutuhan per pcs', 'Varian warna terlacak ke hilir', 'Progres per departemen'],
      ['PO dengan pajak dihitung benar', 'Supplier & jatuh tempo terlacak', 'Barang masuk terhubung stok'],
      ['Lokasi per rak & kartu stok', 'Kategori bahan untuk kepabeanan', 'Barang sisa ikut terlacak'],
      ['SMV dari tim IE Anda', 'EFF = SMV × output ÷ menit', 'Tutup hari sekali tap'],
      ['Preset bulan ini / bulan lalu', 'Sheet per order dan per line', 'Format siap presentasi'],
      ['Bahan → cutting → jahit → QC', 'Setiap mutasi ada waktunya', 'Audit order dalam hitungan detik'],
    ],
  },
} as const

/* ---------- cursor ribbon + hover grid, one rAF loop ---------- */
function CursorGrid() {
  const gridRef = useRef<HTMLCanvasElement>(null)
  const curRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const grid = gridRef.current!, cur = curRef.current!
    const g = grid.getContext('2d')!, c = cur.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = matchMedia('(pointer: fine)').matches
    let W = 0, H = 0, raf = 0
    const mouse = { x: -999, y: -999, tx: -999, ty: -999, seen: false }
    type P = { x: number; y: number }
    const trail: P[] = []
    const ripples: { x: number; y: number; r: number; a: number }[] = []
    const CELL = 56
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5)
      W = innerWidth; H = innerHeight
      for (const cv of [grid, cur]) { cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px' }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); c.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize(); addEventListener('resize', resize)
    const move = (e: PointerEvent) => { mouse.tx = e.clientX; mouse.ty = e.clientY; if (!mouse.seen) { mouse.x = e.clientX; mouse.y = e.clientY; mouse.seen = true } }
    const touch = (e: TouchEvent) => { const t = e.touches[0]; if (t) ripples.push({ x: t.clientX, y: t.clientY, r: 4, a: 0.8 }) }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('touchstart', touch, { passive: true })

    const drawGrid = () => {
      g.clearRect(0, 0, W, H)
      g.strokeStyle = 'rgba(242,245,240,0.045)'; g.lineWidth = 1; g.beginPath()
      for (let x = CELL; x < W; x += CELL) { g.moveTo(x + .5, 0); g.lineTo(x + .5, H) }
      for (let y = CELL; y < H; y += CELL) { g.moveTo(0, y + .5); g.lineTo(W, y + .5) }
      g.stroke()
      if (!mouse.seen || reduced) return
      const R = 190
      const x0 = Math.max(0, Math.floor((mouse.x - R) / CELL)), x1 = Math.min(Math.ceil(W / CELL), Math.ceil((mouse.x + R) / CELL))
      const y0 = Math.max(0, Math.floor((mouse.y - R) / CELL)), y1 = Math.min(Math.ceil(H / CELL), Math.ceil((mouse.y + R) / CELL))
      for (let i = x0; i < x1; i++) for (let j = y0; j < y1; j++) {
        const cx = i * CELL + CELL / 2, cy = j * CELL + CELL / 2
        const d = Math.hypot(cx - mouse.x, cy - mouse.y)
        if (d > R) continue
        const k = Math.pow(1 - d / R, 2)
        g.fillStyle = `rgba(181,226,122,${(k * 0.16).toFixed(3)})`
        g.fillRect(i * CELL + 1, j * CELL + 1, CELL - 2, CELL - 2)
        g.strokeStyle = `rgba(181,226,122,${(k * 0.55).toFixed(3)})`
        g.strokeRect(i * CELL + .5, j * CELL + .5, CELL - 1, CELL - 1)
      }
    }
    const drawCursor = () => {
      c.clearRect(0, 0, W, H)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]; r.r += 3.2; r.a *= 0.94
        c.beginPath(); c.arc(r.x, r.y, r.r, 0, Math.PI * 2)
        c.strokeStyle = `rgba(181,226,122,${r.a.toFixed(3)})`; c.lineWidth = 2; c.stroke()
        if (r.a < 0.02) ripples.splice(i, 1)
      }
      if (!fine || !mouse.seen) return
      if (reduced) { c.beginPath(); c.arc(mouse.x, mouse.y, 5, 0, Math.PI * 2); c.fillStyle = '#B5E27A'; c.fill(); return }
      // spring head
      mouse.x += (mouse.tx - mouse.x) * 0.27
      mouse.y += (mouse.ty - mouse.y) * 0.27
      trail.unshift({ x: mouse.x, y: mouse.y })
      // lag the body: each point eases toward the one ahead
      for (let i = 1; i < trail.length; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.30
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.30
      }
      while (trail.length > 52) trail.pop()
      if (trail.length < 3) return
      const speed = Math.hypot(trail[0].x - trail[2].x, trail[0].y - trail[2].y)
      const maxW = Math.min(30, 11 + speed * 0.6)
      const left: P[] = [], right: P[] = []
      for (let i = 0; i < trail.length; i++) {
        const p = trail[i], q = trail[Math.min(i + 1, trail.length - 1)], o = trail[Math.max(i - 1, 0)]
        let dx = o.x - q.x, dy = o.y - q.y
        const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len
        const w = (maxW / 2) * Math.pow(1 - i / trail.length, 0.85)
        left.push({ x: p.x - dy * w, y: p.y + dx * w })
        right.push({ x: p.x + dy * w, y: p.y - dx * w })
      }
      const poly = [...left, ...right.reverse()]
      c.beginPath()
      c.moveTo((poly[0].x + poly[1].x) / 2, (poly[0].y + poly[1].y) / 2)
      for (let i = 1; i < poly.length; i++) {
        const p = poly[i], n = poly[(i + 1) % poly.length]
        c.quadraticCurveTo(p.x, p.y, (p.x + n.x) / 2, (p.y + n.y) / 2)
      }
      c.closePath(); c.fillStyle = '#B5E27A'; c.fill()
    }
    const loop = () => { drawGrid(); drawCursor(); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move); removeEventListener('touchstart', touch) }
  }, [])
  return (<>
    <canvas ref={gridRef} className="grid-canvas" aria-hidden="true" />
    <canvas ref={curRef} className="cursor-canvas" aria-hidden="true" />
  </>)
}

/* ---------- dummy app screens (blue zeerp UI) ---------- */
const fmt = (n: number) => n.toLocaleString('id-ID')
function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    let raf = 0; const t0 = performance.now()
    const step = (t: number) => { const k = Math.min(1, (t - t0) / 1700); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step) }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [to])
  return <>{fmt(v)}{suffix}</>
}
function Bars({ data, target }: { data: number[]; target?: number }) {
  const max = Math.max(...data, target || 0) * 1.15
  return (
    <div className="bars">
      {data.map((v, i) => (
        <div className="bar-col" key={i}>
          <div className="bar-track">
            {target ? <i className="bar-target" style={{ bottom: `${(target / max) * 100}%` }} /> : null}
            <i className="bar-fill" style={{ height: `${(v / max) * 100}%`, transitionDelay: `${i * 80}ms` }} />
          </div>
          <span>{v}</span>
        </div>
      ))}
    </div>
  )
}
function Side({ active }: { active: string }) {
  const items = ['Dashboard', 'Order & Style', 'Pembelian', 'Barang Masuk', 'Gudang Bahan', 'Cutting', 'Produksi', 'Finishing & QC', 'Gudang FG', 'Invoice']
  return (
    <aside className="app-side">
      <div className="app-logo"><svg viewBox="0 0 56 40" aria-hidden="true"><path d="M43 0C50.18 0 56 5.82 56 13C56 20.18 50.18 26 43 26H34.48L48.48 40H31.52L15.76 24.24C14.67 23.16 14 21.66 14 20C14 16.69 16.69 14 20 14H43C43.55 14 44 13.55 44 13C44 12.45 43.55 12 43 12H20C15.58 12 12 15.58 12 20C12 22.39 13.05 24.53 14.71 26H14.69L28.69 40H20C8.95 40 0 31.05 0 20C0 8.95 8.95 0 20 0H43Z" fill="#3902FF" /><path d="M56 28V40H51.31L39.31 28H56Z" fill="#3902FF" /></svg><b>zeerp</b></div>
      {items.map(i => <span key={i} className={i === active ? 'on' : ''}>{i}</span>)}
    </aside>
  )
}
const ROLES: Record<string, string[]> = {
  Admin: ['All modules', 'User management', 'Batch edit & delete'], Manager: ['Read everything', 'Finance dashboard', 'Reports'],
  Merchandiser: ['Orders & styles', 'Delivery notes', 'Invoices'], PPIC: ['Orders & styles', 'Tasks per department', 'No finance'],
  Warehouse: ['Goods in', 'Material stock', 'Stock cards'], Cutting: ['Cutting per part & colour', 'Panel stock'],
  Production: ['Hourly input', 'Close the day', 'WIP per line'], QC: ['Pass / repair / reject', 'FG movements'],
  FG: ['Finished goods stock', 'Delivery notes'], Viewer: ['Read-only', 'Dashboards'],
}
function ScreenLogin() {
  const [role, setRole] = useState('PPIC')
  return (
    <div className="app"><Side active="Dashboard" /><div className="app-main">
      <h4>Login & roles</h4>
      <div className="login-card"><b>zeerp</b><label>Email<input value={`${role.toLowerCase()}@yourfactory.com`} readOnly /></label><label>Password<input value="••••••••" readOnly /></label><button className="app-btn">Masuk</button></div>
      <div className="chips">{Object.keys(ROLES).map(r => <button key={r} className={r === role ? 'on' : ''} onClick={() => setRole(r)}>{r}</button>)}</div>
      <ul className="perm">{ROLES[role].map(p => <li key={p}>✓ {p}</li>)}</ul>
    </div></div>
  )
}
function ScreenDashboard() {
  const [per, setPer] = useState<'7' | '30'>('30')
  const data = per === '30' ? [42, 55, 48, 70, 66, 82, 78, 95, 88, 104, 98, 112] : [70, 82, 76, 95, 88, 104, 112]
  return (
    <div className="app"><Side active="Dashboard" /><div className="app-main">
      <div className="app-head"><h4>Dashboard</h4><div className="chips">{(['7', '30'] as const).map(p => <button key={p} className={per === p ? 'on' : ''} onClick={() => setPer(p)}>{p} days</button>)}</div></div>
      <div className="kpis">
        <div><span>Active orders</span><b><Count to={per === '30' ? 19 : 14} /></b></div>
        <div><span>Output today</span><b><Count to={4280} /></b></div>
        <div><span>Efficiency</span><b><Count to={76} suffix="%" /></b></div>
        <div><span>QC pass</span><b><Count to={94} suffix="%" /></b></div>
      </div>
      <p className="chart-t">Output trend (×100 pcs)</p><Bars key={per} data={data} />
    </div></div>
  )
}
const ORDERS = [
  { id: 'ORD-1042', style: 'T-Shirt Basic', qty: 12000, colour: 'Black / White', done: 68, bom: [['Cotton combed 30s', '0.42 kg', '5,040 kg'], ['Rib collar', '0.05 kg', '600 kg'], ['Sewing thread', '1 cone', '12,000'], ['Hangtag + polybag', '1 set', '12,000']] },
  { id: 'ORD-1043', style: 'Hoodie Fleece', qty: 4500, colour: 'Navy', done: 34, bom: [['Fleece 280gsm', '0.85 kg', '3,825 kg'], ['Zipper YKK', '1 pc', '4,500'], ['Drawstring', '1.2 m', '5,400 m'], ['Label woven', '1 pc', '4,500']] },
  { id: 'ORD-1044', style: 'Polo Pique', qty: 8000, colour: 'Maroon / Grey', done: 91, bom: [['Pique cotton', '0.38 kg', '3,040 kg'], ['Buttons', '3 pcs', '24,000'], ['Collar knit', '1 set', '8,000'], ['Hangtag + polybag', '1 set', '8,000']] },
]
function ScreenOrders() {
  const [o, setO] = useState(0); const cur = ORDERS[o]
  return (
    <div className="app"><Side active="Order & Style" /><div className="app-main">
      <h4>Orders & BOM</h4>
      <div className="chips">{ORDERS.map((x, i) => <button key={x.id} className={i === o ? 'on' : ''} onClick={() => setO(i)}>{x.id}</button>)}</div>
      <div className="order-meta"><b>{cur.style}</b><span>{fmt(cur.qty)} pcs · {cur.colour}</span>
        <div className="progress"><i style={{ width: cur.done + '%' }} /></div><span>{cur.done}% produced</span></div>
      <table className="tbl"><thead><tr><th>Material</th><th>Per piece</th><th>Total need</th></tr></thead>
        <tbody>{cur.bom.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
    </div></div>
  )
}
const POS = [
  ['PO-2211', 'PT Kain Nusantara', 'Cotton combed 30s', 'Received'], ['PO-2212', 'CV Aksesoris Jaya', 'Zipper & buttons', 'In transit'],
  ['PO-2213', 'PT Benang Emas', 'Sewing thread', 'Received'], ['PO-2214', 'PT Kain Nusantara', 'Fleece 280gsm', 'Draft'],
  ['PO-2215', 'UD Labelindo', 'Hangtag & woven label', 'In transit'],
]
function ScreenPurchasing() {
  const [f, setF] = useState('All')
  const rows = POS.filter(p => f === 'All' || p[3] === f)
  return (
    <div className="app"><Side active="Pembelian" /><div className="app-main">
      <h4>Purchasing</h4>
      <div className="chips">{['All', 'Draft', 'In transit', 'Received'].map(s => <button key={s} className={f === s ? 'on' : ''} onClick={() => setF(s)}>{s}</button>)}</div>
      <table className="tbl"><thead><tr><th>PO</th><th>Supplier</th><th>Item</th><th>Status</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td><em className={'st st-' + r[3].replace(' ', '-')}>{r[3]}</em></td></tr>)}</tbody></table>
      <p className="note">Tax handled per PO: PPN, PPh 22/23, import duty — total payable computed, not typed.</p>
    </div></div>
  )
}
const STOCK = [
  ['Cotton combed 30s — Black', 'Fabric', 3240, 'kg', 'A-01'], ['Fleece 280gsm — Navy', 'Fabric', 1180, 'kg', 'A-02'],
  ['Zipper YKK 60cm', 'Accessory', 8600, 'pcs', 'B-03'], ['Sewing thread 40s', 'Accessory', 1240, 'cone', 'B-01'],
  ['Polybag 30×40', 'Packaging', 45200, 'pcs', 'C-02'], ['Hangtag', 'Packaging', 9800, 'pcs', 'C-01'],
]
function ScreenWarehouse() {
  const [f, setF] = useState('All')
  const rows = STOCK.filter(s => f === 'All' || s[1] === f)
  return (
    <div className="app"><Side active="Gudang Bahan" /><div className="app-main">
      <h4>Warehouse / inventory</h4>
      <div className="chips">{['All', 'Fabric', 'Accessory', 'Packaging'].map(s => <button key={s} className={f === s ? 'on' : ''} onClick={() => setF(s)}>{s}</button>)}</div>
      <table className="tbl"><thead><tr><th>Material</th><th>Balance</th><th>Rack</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r[0] as string}><td>{r[0]}</td><td><b>{fmt(r[2] as number)}</b> {r[3]}</td><td>{r[4]}</td></tr>)}</tbody></table>
      <p className="note">Every goods-in and issue writes a stock movement. Balance is computed, never edited by hand.</p>
    </div></div>
  )
}
function ScreenHourly() {
  const [line, setLine] = useState(1)
  const base = useMemo<number[][]>(() => [[], [92, 105, 118, 121, 98, 124, 130, 126], [78, 88, 95, 102, 84, 108, 112, 109], [110, 122, 128, 131, 105, 136, 140, 138]], [])
  const [extra, setExtra] = useState(0)
  const data = base[line].map((v, i) => v + (i === base[line].length - 1 ? extra : 0))
  const total = data.reduce((a, b) => a + b, 0), target = 125
  const eff = Math.round((27.21 * total) / (42 * 8 * 60) * 100)
  return (
    <div className="app"><Side active="Produksi" /><div className="app-main">
      <div className="app-head"><h4>Hourly production</h4><div className="chips">{[1, 2, 3].map(l => <button key={l} className={line === l ? 'on' : ''} onClick={() => { setLine(l); setExtra(0) }}>Line {l}</button>)}</div></div>
      <Bars key={line + '-' + extra} data={data} target={target} />
      <div className="hourly-foot"><span>Total <b>{fmt(total)}</b> pcs · target {target}/h</span><span>SMV 27.21 · EFF <b>{eff}%</b></span>
        <span className="stepper"><button onClick={() => setExtra(e => e - 5)} aria-label="decrease">−</button> last hour <button onClick={() => setExtra(e => e + 5)} aria-label="increase">+</button></span></div>
    </div></div>
  )
}
function ScreenReport() {
  const [per, setPer] = useState<'month' | 'last'>('month')
  const [by, setBy] = useState<'order' | 'line'>('order')
  const rows = by === 'order'
    ? [['ORD-1042', per === 'month' ? 8160 : 6240], ['ORD-1043', per === 'month' ? 1530 : 980], ['ORD-1044', per === 'month' ? 7280 : 7110]]
    : [['Line 1', per === 'month' ? 6840 : 5920], ['Line 2', per === 'month' ? 5910 : 5105], ['Line 3', per === 'month' ? 4220 : 3305]]
  const exportCsv = () => {
    const csv = 'zeerp production report (demo)\n' + rows.map(r => `${r[0]},${r[1]}`).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'zeerp-production-demo.csv'; a.click()
    URL.revokeObjectURL(a.href)
  }
  return (
    <div className="app"><Side active="Dashboard" /><div className="app-main">
      <h4>Production dashboard</h4>
      <div className="chips">
        <button className={per === 'month' ? 'on' : ''} onClick={() => setPer('month')}>This month</button>
        <button className={per === 'last' ? 'on' : ''} onClick={() => setPer('last')}>Last month</button>
        <button className={by === 'order' ? 'on' : ''} onClick={() => setBy('order')}>Per order</button>
        <button className={by === 'line' ? 'on' : ''} onClick={() => setBy('line')}>Per line</button>
      </div>
      <table className="tbl"><thead><tr><th>{by === 'order' ? 'Order' : 'Line'}</th><th>Actual output</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r[0] as string}><td>{r[0]}</td><td><b>{fmt(r[1] as number)}</b> pcs</td></tr>)}</tbody></table>
      <button className="app-btn" onClick={exportCsv}>⬇ Export Excel (demo CSV)</button>
      <p className="note">In the real zeerp this is a formatted .xlsx: summary per order, per line, daily detail.</p>
    </div></div>
  )
}
const TRACE = [
  ['Material in', 'Cotton combed 30s received, rack A-01', '12 Dec · 08:14'], ['Cutting', 'Panels cut per part & colour — Black', '12 Dec · 13:40'],
  ['Sewing', 'Line 1 + Line 3, hourly output tracked', '13–14 Dec'], ['Finishing & QC', '94% pass, 4% repair, 2% reject', '14 Dec · 16:05'],
  ['Finished goods', '8,160 pcs into FG stock, per colour', '14 Dec · 17:20'], ['Delivery & invoice', 'Surat jalan issued, invoice per shipment', '15 Dec · 09:02'],
]
function ScreenTrace() {
  const [s, setS] = useState(2)
  return (
    <div className="app"><Side active="Dashboard" /><div className="app-main">
      <h4>Traceability — ORD-1042</h4>
      <div className="trace">
        {TRACE.map((t, i) => (
          <button key={t[0]} className={'trace-step' + (i <= s ? ' done' : '') + (i === s ? ' cur' : '')} onClick={() => setS(i)}>
            <i>{i + 1}</i><span>{t[0]}</span>
          </button>
        ))}
      </div>
      <div className="trace-detail"><b>{TRACE[s][0]}</b><p>{TRACE[s][1]}</p><span>{TRACE[s][2]}</span></div>
    </div></div>
  )
}
const SCREENS = [ScreenLogin, ScreenDashboard, ScreenOrders, ScreenPurchasing, ScreenWarehouse, ScreenHourly, ScreenReport, ScreenTrace]


/* ---------- animated live dashboard (dummy) ---------- */
function LiveDash({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !ref.current) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting) timer = window.setInterval(() => setTick(v => v + 1), 2800)
    }, { threshold: 0.25 })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [])
  const base = [42, 58, 51, 66, 61, 74, 69, 82]
  const bars = base.map((v, i) => Math.max(24, Math.min(96, v + Math.round(Math.sin(tick * 1.3 + i * 1.7) * 11))))
  const output = 4280 + tick * 37
  const eff = 74 + (tick % 5)
  const qc = 92 + (tick % 4)
  const prog = 62 + (tick % 6) * 2
  const feed = lang === 'en'
    ? [['Line 1', 'HOODIE-204 · 118 pcs/h', 'On target'], ['Line 3', 'TEE-118 · QC passed 94%', 'Running'], ['Cutting', 'CHINO-077 · panels complete', 'Ready'], ['Warehouse', 'Fabric roll issued · Rack B4', 'Synced']]
    : [['Line 1', 'HOODIE-204 · 118 pcs/jam', 'Sesuai target'], ['Line 3', 'TEE-118 · QC lulus 94%', 'Berjalan'], ['Cutting', 'CHINO-077 · panel lengkap', 'Siap'], ['Gudang', 'Roll kain keluar · Rak B4', 'Tersinkron']]
  const rows = feed.map((_, i) => feed[(i + tick) % feed.length])
  const C = 2 * Math.PI * 52
  return (
    <div className="live-dash" ref={ref}>
      <div className="live-head"><span className="live-dot" />{lang === 'en' ? 'Production floor — live' : 'Lantai produksi — live'}<em>{lang === 'en' ? 'Demo data' : 'Data demo'}</em></div>
      <div className="live-kpis">
        <div><span>{lang === 'en' ? 'Output today' : 'Output hari ini'}</span><b><Count to={output} /></b><small>pcs</small></div>
        <div><span>{lang === 'en' ? 'Efficiency' : 'Efisiensi'}</span><b>{eff}%</b><small>SMV × output</small></div>
        <div><span>QC pass</span><b>{qc}%</b><small>{lang === 'en' ? 'repair tracked' : 'repair tercatat'}</small></div>
        <div><span>{lang === 'en' ? 'Active orders' : 'Order aktif'}</span><b><Count to={19} /></b><small>6 lines</small></div>
      </div>
      <div className="live-grid">
        <div className="live-chart">
          <p>{lang === 'en' ? 'Output per hour — all lines' : 'Output per jam — semua line'}</p>
          <div className="live-bars">{bars.map((v, i) => <i key={i} style={{ height: v + '%', transitionDelay: i * 60 + 'ms' }} />)}</div>
        </div>
        <div className="live-donut">
          <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="donut-bg" /><circle cx="60" cy="60" r="52" className="donut-fg" strokeDasharray={C} strokeDashoffset={C * (1 - prog / 100)} /></svg>
          <b>{prog}%</b><span>{lang === 'en' ? 'order progress' : 'progres order'}</span>
        </div>
        <ul className="live-feed">{rows.map((r, i) => <li key={r[0]} style={{ opacity: 1 - i * 0.16 }}><b>{r[0]}</b><span>{r[1]}</span><em>{r[2]}</em></li>)}</ul>
      </div>
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [mod, setMod] = useState(1)
  const t = T[lang]
  const Screen = SCREENS[mod]
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis: Lenis | null = null
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09 })
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => lenis?.raf(time * 1000)
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
      return () => { gsap.ticker.remove(tick); lenis?.destroy() }
    }
  }, [])
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => {
        const head = el.tagName === 'H1' || el.tagName === 'H2'
        const sibs = el.parentElement ? [...el.parentElement.querySelectorAll(':scope > [data-reveal]')] : []
        const delay = Math.min(sibs.indexOf(el), 5) * 0.12
        gsap.fromTo(el,
          { y: head ? 64 : 46, opacity: 0, filter: 'blur(10px)', scale: 0.985, clipPath: head ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', scale: 1, clipPath: 'inset(0 0 0% 0)',
            duration: head ? 1.6 : 1.45, delay, ease: 'power3.out', clearProps: 'filter,clipPath',
            scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play reverse play reverse' } })
      })
    })
    return () => ctx.revert()
  }, [lang])
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <>
      <CursorGrid />
      <header className="nav">
        <button className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="zeerp — back to top">
          <ZeerpLogo className="nav-logo" />
          <span>zeerp</span>
        </button>
        <nav>
          <button onClick={() => go('showcase')}>zeerp</button>
          <button onClick={() => go('why')}>{lang === 'en' ? 'Why' : 'Kenapa'}</button>
          <button onClick={() => go('custom')}>Custom</button>
          <button onClick={() => go('contact')}>{lang === 'en' ? 'Contact' : 'Kontak'}</button>
        </nav>
        <div className="nav-right">
          <a className="nav-back" href="https://rezipn.github.io/porto-rezi-ms/">{t.back}</a>
          <div className="lang" role="group" aria-label="Language">
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'id' ? 'on' : ''} onClick={() => setLang('id')}>ID</button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="corner tl">Rezi Palifta Nadaredo</div>
          <div className="corner tr">{t.role}</div>
          <p className="hero-kicker" data-reveal>zeerp — garment ERP</p>
          <h1 data-reveal>{t.heroA}<br /><em>{t.heroB}</em></h1>
          <p className="hero-sub" data-reveal>{t.heroSub}</p>
          <div className="hero-cta" data-reveal>
            <a className="btn solid" href="https://rezipn.github.io/zeerp/login">{t.explore} ↗</a>
            <a className="btn ghost" href={WA} target="_blank" rel="noreferrer">{t.talk}</a>
          </div>
          <ul className="hero-meta" data-reveal>{t.heroMeta.map(m => <li key={m}>{m}</li>)}</ul>
        </section>

        <section className="section live-sec"><div data-reveal><LiveDash lang={lang} /></div></section>

        <section id="showcase" className="section">
          <div className="sec-head" data-reveal>
            <span className="idx">{t.showcaseIdx}</span>
            <h2>{t.showcaseH}</h2>
            <p>{t.showcaseSub}</p>
          </div>
          <div className="tour" data-reveal>
            <div className="tour-tabs" role="tablist" aria-label="zeerp modules">
              {t.modules.map((m, i) => (
                <button key={m} role="tab" aria-selected={mod === i} className={mod === i ? 'on' : ''} onClick={() => setMod(i)}>
                  <span>{String(i + 1).padStart(2, '0')}</span>{m}
                </button>
              ))}
            </div>
            <div className="browser">
              <div className="browser-bar"><i /><i /><i /><span>zeerp — {t.modules[mod]}</span><em>{t.demo}</em></div>
              <Screen key={mod} />
            </div>
            <div className="tour-copy" key={'c' + mod}>
              <h3>{t.modules[mod]}</h3>
              <p>{t.modDesc[mod]}</p>
              <ul>{t.modBullets[mod].map(b => <li key={b}>{b}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="why" className="section">
          <div className="sec-head" data-reveal><span className="idx">{t.whyIdx}</span><h2>{t.whyH}</h2></div>
          <div className="why-grid">
            {t.why.map((w, i) => (
              <article className="why-card" key={w[0]} data-reveal>
                <span>{String(i + 1).padStart(2, '0')}</span><h3>{w[0]}</h3><p>{w[1]}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="custom" className="section">
          <div className="sec-head" data-reveal>
            <span className="idx">{t.customIdx}</span><h2>{t.customH}</h2><p>{t.customSub}</p>
          </div>
          <div className="steps">
            {t.steps.map((s, i) => (
              <article key={s[0]} data-reveal><span>Step {i + 1}</span><h3>{s[0]}</h3><p>{s[1]}</p></article>
            ))}
          </div>
          <ul className="can-build" data-reveal>{t.canBuild.map(c => <li key={c}>{c}</li>)}</ul>
          <p className="price" data-reveal>{t.price}</p>
        </section>

        <section id="contact" className="section contact">
          <span className="idx" data-reveal>{t.contactIdx}</span>
          <h2 data-reveal>{t.contactH}</h2>
          <p data-reveal>{t.contactSub}</p>
          <div className="hero-cta" data-reveal>
            <a className="btn solid" href={WA} target="_blank" rel="noreferrer">{t.waBtn}</a>
            <a className="btn ghost" href={MAIL}>{t.mailBtn}</a>
          </div>
        </section>
      </main>
      <footer>
        <span className="footer-brand"><ZeerpLogo className="footer-logo" /><b>zeerp</b></span>
        <span>© 2026 Rezi Palifta Nadaredo</span>
        <span>{t.role}</span>
        <a href="https://rezipn.github.io/porto-rezi-ms/">{t.back}</a>
      </footer>
    </>
  )
}

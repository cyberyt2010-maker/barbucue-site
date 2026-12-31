import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react'
import NumberFlow from '@number-flow/react'
import BezierEasing from 'bezier-easing'
import './style.css'

// Bézier Easing (premium-ui-libraries): one deliberate curve for reveals
const ease = BezierEasing(0.22, 1, 0.36, 1)
const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.7, ease } }

const PHONES = [
  { display: '0559 35 55 61', wa: '213559355561' },
  { display: '0555 16 79 32', wa: '213555167932' },
]
const MENU = [
  { id: 'syrian', name: 'شاورما سورية', note: 'تخصص المحل — صلصة الثوم على الطريقة السورية', price: 250, offer: '5 بـ 1000 دج', img: 'media/Dhf149OgpCL-frame.webp' },
  { id: 'meat', name: 'شاورما لحم محلي', note: 'لحم محلي على السيخ', price: 500, img: 'media/f3-10.webp' },
  { id: 'mix', name: 'شاورما لحم ودجاج', note: 'الاثنين في ساندويتش واحد', price: 350, img: 'media/f3-15.webp' },
  { id: 'whole', name: 'دجاج محمّر كامل', note: 'دجاجة كاملة محمّرة', price: 850, img: 'media/f1-10.webp' },
  { id: 'grill', name: 'أطباق / دجاج مشوي', note: 'مشويات وأطباق اليوم', price: 450, img: 'media/Dg3H9PLxfyG-frame.webp' },
]
const GALLERY = ['f1-5','f1-15','f1-20','f3-5','f3-20','DfVJobmoJcH-frame','Dhf6qESg-PT-frame','f3-15']
const lineTotal = (item, q) => item.id === 'syrian' ? Math.floor(q / 5) * 1000 + (q % 5) * 250 : q * item.price
const waLink = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`

function App() {
  const [cart, setCart] = useState({})
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 90]) // Motion parallax
  const setQty = (id, d) => setCart(c => ({ ...c, [id]: Math.max(0, (c[id] || 0) + d) }))
  const total = useMemo(() => MENU.reduce((s, i) => s + lineTotal(i, cart[i.id] || 0), 0), [cart])
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const orderText = 'السلام عليكم، حاب نطلب من مطعم نور الدين كوكو:\n' +
    MENU.filter(i => cart[i.id]).map(i => `• ${i.name} × ${cart[i.id]} = ${lineTotal(i, cart[i.id])} دج`).join('\n') +
    `\nالمجموع: ${total} دج`

  return (<>
    <header className="topbar">
      <a className="brand" href="#top">BARBECUE<span>نور الدين كوكو</span></a>
      <nav><a href="#menu">القائمة</a><a href="#gallery">الصور</a><a href="#place">المحل</a></nav>
      <a className="callbtn" href="tel:+213559355561">0559 35 55 61</a>
    </header>

    <section className="hero" id="top">
      <motion.div className="hero-media" style={{ y: heroY }}>
        <video src="media/best1.mp4" poster="media/DfVJobmoJcH-frame.webp" autoPlay muted loop playsInline />
      </motion.div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <p className="kicker">مطعم نور الدين كوكو — جيجل</p>
        <h1>الشاورما<br/>السورية<span>كما يجب أن تكون</span></h1>
        <p className="hero-sub">سيخ يدور، صلصة ثوم تنسكب، وخبز يتحمّص على النار. هذا تخصصنا منذ اليوم الأول.</p>
        <div className="hero-cta">
          <a className="btn btn-red" href="#menu">شوف القائمة واطلب</a>
          <a className="btn btn-ghost" href={waLink(PHONES[0].wa, 'السلام عليكم، حاب نطلب شاورما سورية')} target="_blank" rel="noreferrer">اطلب واتساب</a>
        </div>
      </div>
      <motion.div className="stamp" initial={{ rotate: -18, scale: 1.6, opacity: 0 }} animate={{ rotate: -10, scale: 1, opacity: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 160, damping: 14 }}>
        عرض<br/><b>5 بـ 1000</b><br/>دج
      </motion.div>
    </section>

    <section className="strip">
      <span>شاورما سورية</span><i>✦</i><span>لحم محلي</span><i>✦</i><span>دجاج محمّر</span><i>✦</i><span>مشويات</span><i>✦</i><span>توصيل متوفر</span><i>✦</i><span>فضاء عائلي</span>
    </section>

    <main>
      <section className="menu" id="menu">
        <motion.div {...reveal} className="sec-head">
          <h2>القائمة</h2>
          <p>الأسعار من صفحة المحل، وقد تتغير. اختر الكمية وابعت طلبك واتساب — بلا حساب، بلا تعقيد.</p>
        </motion.div>
        <div className="menu-list">
          {MENU.map((item, idx) => (
            <motion.article key={item.id} {...reveal} transition={{ ...reveal.transition, delay: idx * 0.06 }} className={idx === 0 ? 'dish dish-hero' : 'dish'}>
              <img src={item.img} alt={item.name} loading="lazy" />
              <div className="dish-body">
                <div className="dish-line"><h3>{item.name}</h3><span className="dots" /><span className="price">{item.price} دج</span></div>
                <p>{item.note}{item.offer && <b className="offer"> — العرض: {item.offer}</b>}</p>
                <div className="dish-actions">
                  <div className="stepper">
                    <button aria-label="نقص" onClick={() => setQty(item.id, -1)}>−</button>
                    <NumberFlow value={cart[item.id] || 0} />
                    <button aria-label="زيد" onClick={() => setQty(item.id, 1)}>+</button>
                  </div>
                  <a href={waLink(PHONES[0].wa, `السلام عليكم، حاب نطلب: ${item.name} (${item.price} دج)`)} target="_blank" rel="noreferrer">اطلب هذا الطبق</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="story">
        <motion.div {...reveal}>
          <h2>لماذا الشاورما السورية عندنا؟</h2>
          <p>لأنها ليست طبقاً في القائمة، هي سبب وجود المحل. اللحم والدجاج على السيخ أمامك، والصلصة تُسكب سخية كما في فيديوهاتنا، والخبز يأخذ تحميصته الأخيرة على النار قبل أن يصلك.</p>
          <a className="textlink" href="https://www.instagram.com/barbucue_food" target="_blank" rel="noreferrer">شوف الشغل بعينيك على إنستغرام @barbucue_food ←</a>
        </motion.div>
        <motion.video {...reveal} src="media/best2.mp4" poster="media/Dhf6qESg-PT-frame.webp" autoPlay muted loop playsInline />
      </section>

      <section className="gallery" id="gallery">
        <motion.div {...reveal} className="sec-head"><h2>من المحل</h2><p>صور حقيقية من صفحة المحل، بلا تجميل.</p></motion.div>
        <div className="gal-grid">
          {GALLERY.map((g, i) => <motion.img key={g} {...reveal} transition={{ ...reveal.transition, delay: (i % 4) * 0.05 }} src={`media/${g}.webp`} alt="من مطعم باربكيو" loading="lazy" className={i === 0 ? 'gal-big' : ''} />)}
        </div>
      </section>

      <section className="place" id="place">
        <motion.div {...reveal} className="place-copy">
          <h2>وين تلقانا</h2>
          <p className="addr">أمام مسجد الهدى، فلاج مصطفى، جيجل</p>
          <p>فضاء للعائلات، والتوصيل متوفر. اتصل ولا ابعت واتساب وطلبك يتحضّر.</p>
          <div className="phones">
            {PHONES.map(p => <a key={p.wa} href={waLink(p.wa, 'السلام عليكم، حاب نطلب')} target="_blank" rel="noreferrer" dir="ltr">{p.display}</a>)}
          </div>
          <a className="btn btn-red" href="https://www.google.com/maps/search/?api=1&query=36.8216684,5.756328" target="_blank" rel="noreferrer">افتح في خرائط غوغل</a>
        </motion.div>
        <motion.img {...reveal} src="media/Dhf6qESg-PT-frame.webp" alt="إطلالة من المحل" loading="lazy" />
      </section>
    </main>

    <footer>
      <p className="foot-brand">BARBECUE — نور الدين كوكو</p>
      <p>أمام مسجد الهدى، فلاج مصطفى، جيجل · <span dir="ltr">0559 35 55 61</span></p>
      <p className="socials">
        <a href="https://www.instagram.com/barbucue_food" target="_blank" rel="noreferrer">إنستغرام @barbucue_food</a>
        <a href="https://www.tiktok.com/@barbucue0" target="_blank" rel="noreferrer">تيك توك @barbucue0</a>
      </p>
    </footer>

    <a className="wa-float" href={waLink(PHONES[0].wa, 'السلام عليكم، حاب نطلب')} target="_blank" rel="noreferrer" aria-label="اطلب واتساب">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg>
    </a>

    <AnimatePresence>
      {count > 0 && (
        <motion.div className="cartbar" initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
          <div><b><NumberFlow value={count} /> صنف</b><span>المجموع <NumberFlow value={total} /> دج</span></div>
          <a href={waLink(PHONES[0].wa, orderText)} target="_blank" rel="noreferrer">ابعت الطلب واتساب</a>
        </motion.div>
      )}
    </AnimatePresence>
  </>)
}
createRoot(document.getElementById('root')).render(<App />)

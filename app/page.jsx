'use client'

import {useEffect,useRef,useState} from 'react'
import {motion,MotionConfig} from 'motion/react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Menu, X, Phone, Droplets, AirVent, Wrench, Settings, GlassWater, Copy, MapPin, Clock3, MessageCircle, Waves, ChevronDown} from 'lucide-react'
import {BlurText,RevealLink,ShimmerButton,HoverBorderGradient,Faq1} from './ui'
import {services,questions,contact} from './content'

const nav=[['home','الرئيسية'],['services','خدماتنا'],['about','من نحن'],['faq','الأسئلة الشائعة']]
const icons=[GlassWater,Droplets,AirVent,Settings,Wrench]
function Brand(){
  return <a className="brand flex items-center gap-3" href="#home">
    <img src="/mark.svg" alt="" width="58" height="36"/>
    <span>أكوا نوفا<small dir="ltr">AQUA NOVA</small></span>
  </a>
}

function Order({initial,onClose}){
  const dialog=useRef(null)
  const [index,select]=useState(initial)
  const [area,setArea]=useState('')
  const [details,setDetails]=useState('')
  const [status,setStatus]=useState('')
  const message=['السلام عليكم، محتاج خدمة '+services[index][0]+' من أكوا نوفا.',area.trim() && 'المنطقة: '+area.trim(),details.trim()].filter(Boolean).join('\n')
  useEffect(()=>{
    const el=dialog.current
    el.showModal()
    return ()=>el.close()
  },[])
  async function submit(e){
    e.preventDefault()
    if(contact.whatsapp){
      window.open('https://wa.me/'+contact.whatsapp+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer')
      return
    }
    try{ await navigator.clipboard.writeText(message); setStatus('تم نسخ الطلب. لم يتم إرساله للشركة.') }
    catch{setStatus('حدّد نص الطلب وانسخه يدويًا.')}
  }
  return <dialog ref={dialog} onCancel={onClose} onClick={e=>{if(e.target===dialog.current)onClose()}} aria-labelledby="orderTitle">
    <form onSubmit={submit} onChange={()=>setStatus('')}>
      <div className="flex items-center justify-between"><h2 id="orderTitle">طلب خدمة</h2>
      <button type="button" aria-label="إغلاق" onClick={onClose}><X/></button></div>
      <label>الخدمة<span className="relative block"><select value={index} onChange={e=>select(Number(e.target.value))}>
        {services.map(([title],i)=><option key={title} value={i}>{title}</option>)}
      </select><ChevronDown className="absolute left-3 top-4 pointer-events-none" size={18}/></span></label>
      <label>المنطقة<input value={area} onChange={e=>setArea(e.target.value)} placeholder="مثلاً، المعادي، القاهرة" maxLength={90}/></label>
      <label>تفاصيل الطلب<textarea value={details} onChange={e=>setDetails(e.target.value)} placeholder={services[index][3]} maxLength={800}/></label>
      {!contact.whatsapp && <p>نسخة تجريبية. تقدر تنسخ الطلب لحين تفعيل التواصل المباشر.</p>}
      <ShimmerButton type="submit">{contact.whatsapp?<><MessageCircle/>فتح واتساب</>:<><Copy size={18}/>نسخ الطلب</>}</ShimmerButton>
      <div role="status">{status}</div>
      {status.startsWith('حدّد') && <textarea readOnly aria-label="نص الطلب" onFocus={e=>e.target.select()} value={message}/>}
    </form>
  </dialog>
}

function Photo({index}){
  return <motion.div key={index} aria-hidden className="photo" initial={{opacity:.6}} animate={{opacity:1}}
    style={{backgroundPosition:(index%2*100)+'% '+Math.floor(index/2)*50+'%'}}/>
}

export default function Home(){
  const [menu,toggle]=useState(false)
  const [current,activate]=useState('home')
  const [selected,select]=useState(0)
  const [order,open]=useState(null)
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.to('.art img',{yPercent:7,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
      gsap.utils.toArray('.feature').forEach(el=>gsap.from(el,{y:28,duration:.65,scrollTrigger:{trigger:el,start:'top 92%'}}))
    })
    const sections=[...nav.map(([key])=>document.getElementById(key)),document.getElementById('contact')]
    function track(){activate(sections.filter(el=>el.getBoundingClientRect().top<=window.innerHeight*.36).at(-1)?.id || 'home')}
    track()
    window.addEventListener('scroll',track,{passive:true})
    return ()=>{media.revert();window.removeEventListener('scroll',track)}
  },[])
  return <MotionConfig reducedMotion="user">
    <header onKeyDown={e=>{if(e.key==='Escape')toggle(false)}}>
      <div className="wrap flex items-center justify-between">
        <Brand/>
        <nav className={menu?'open':''} id="navigation">{nav.map(([key,label])=>
          <RevealLink key={key} href={'#'+key} aria-current={current===key?'location':undefined} onClick={()=>toggle(false)}>{label}</RevealLink>)}</nav>
        <div className="flex items-center gap-4">
          <a className="pill contact" href="#contact" onClick={()=>toggle(false)}><Phone size={18}/>تواصل معنا</a>
          <button className="menu" aria-label="القائمة" aria-controls="navigation" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button>
        </div>
      </div>
    </header>
    <main onClick={()=>toggle(false)}>
      <section id="home" className="hero">
        <div className="wrap relative">
          <div className="intro relative z-10">
            <div className="eyebrow"><Waves size={23}/> أكوا نوفا لأنظمة المياه والتكييف</div>
            <h1><BlurText text="مياه أنقى،"/><span className="accent">وهواء منعش</span></h1>
            <p>حلول متكاملة لتنقية المياه وتكييف الهواء في بيتك وشغلك، من اختيار الجهاز المناسب لحد التركيب والصيانة.</p>
            <div className="actions flex gap-4">
              <ShimmerButton onClick={()=>document.getElementById('services').scrollIntoView()}>استكشف خدماتنا<ChevronDown size={19}/></ShimmerButton>
              <HoverBorderGradient onClick={()=>open(4)}><Wrench size={19}/>طلب صيانة</HoverBorderGradient>
            </div>
          </div>
          <div className="art"><img src="/hero.webp" alt="تكييف وفلتر مياه منزلي من أكوا نوفا" width="1402" height="1122" fetchPriority="high"/></div>
        </div>
      </section>
      <section id="services" aria-label="خدماتنا" className="wrap">
        <div className="choices">
          {services.map(([name],i)=>{
            const Icon=icons[i]
            return <button aria-pressed={i===selected} aria-controls="detail" key={name}
              onClick={()=>{select(i);document.getElementById('detail').scrollIntoView({block:'nearest'})}}>
              <Icon strokeWidth={1.5}/>{name}
            </button>
          })}
        </div>
        <div className="feature section" id="detail">
          <div aria-live="polite">
            <span className="eyebrow">{services[selected][0]}</span>
            <h2>{services[selected][1]}</h2><p>{services[selected][2]}</p>
            <ShimmerButton onClick={()=>open(selected)}>اطلب الخدمة</ShimmerButton>
          </div>
          <Photo index={selected}/>
        </div>
      </section>
      <section id="about"><div className="wrap section feature">
        <Photo index={5}/>
        <div><span className="eyebrow">من نحن</span><h2>أكوا نوفا</h2>
          <p>إحنا شركة مصرية متخصصة في أنظمة المياه والتكييف. بنشتغل مع أصحاب البيوت والشركات عشان نختار مع بعض الحل المناسب للمكان والاستخدام اليومي.</p>
          <p>بعد التركيب، تقدر ترجع لنا لتغيير شمعات الفلتر أو صيانة التكييف أو طلب قطعة غيار تناسب موديل جهازك.</p>
        </div>
      </div></section>
      <Faq1 items={questions}/>
      <section id="contact"><div className="wrap section flex flex-wrap items-center justify-between gap-8">
        <div><h2>تواصل معنا</h2>
          {!contact.whatsapp && <p>بيانات التواصل تجريبية لحين اعتمادها</p>}
          <div className="info"><MapPin/>{contact.office}</div>
          <div className="info"><Phone/><bdi dir="ltr">{contact.phone}</bdi></div>
          <div className="info"><Clock3/>{contact.hours}</div>
        </div>
        <ShimmerButton onClick={()=>open(selected)}>جهّز طلبك<MessageCircle size={20}/></ShimmerButton>
      </div></section>
    </main>
    <footer className="wrap flex flex-wrap justify-between items-center gap-5 py-8"><Brand/><a href="#home">العودة للرئيسية</a></footer>
    {order!==null && <Order initial={order} onClose={()=>open(null)}/>}
  </MotionConfig>
}

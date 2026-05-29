'use client'
import { useState } from 'react'

export default function GetMyPlanClient({ c }){
  const tiers=(c.estimator?.tiers||[]).filter(t=>t.enabled!==false)
  const services=(c.estimator?.services||[]).filter(s=>s.enabled!==false)
  const g=c.getMyPlan||{}
  const [form,setForm]=useState({name:'',phone:'',email:'',address:'',city:'',propertyStyle:tiers[0]?.name||'',selectedServices:[],preferredContact:'Phone call',message:''})
  const [sent,setSent]=useState(false)
  function toggle(id){ setForm(f=>({...f,selectedServices:f.selectedServices.includes(id)?f.selectedServices.filter(x=>x!==id):[...f.selectedServices,id]})) }
  async function submit(e){
    e.preventDefault()
    const chosen=services.filter(s=>form.selectedServices.includes(s.id))
    const body={...form,source:'Get My Plan Page',tier:form.propertyStyle,selectedServices:chosen.map(s=>`${s.name} ${s.frequency}`).join(', '),status:'New',notes:form.message}
    const r=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    if(r.ok)setSent(true)
  }
  if(sent) return <section className="estimateSuccess"><h2>{g.successHeadline||'Your request was sent.'}</h2><p>{g.successText||'Yard Loop will review your property details and follow up.'}</p><a className="btn" href="/">Back Home</a></section>
  return <div className="estimatorGrid customPlanGrid">
    <div className="estimateBuilder">
      <section className="estimateStep"><div className="stepHead"><b>1</b><div><h2>{g.propertyLabel||'My property style'}</h2><p>Choose the option that feels closest. No acreage guessing required.</p></div></div><div className="tierGrid">{tiers.map(t=><button type="button" key={t.id} className={form.propertyStyle===t.name?'tier active':'tier'} onClick={()=>setForm({...form,propertyStyle:t.name})}><strong>{t.name}</strong><span>{t.yardRange}</span><span>{t.homeRange}</span><small>Custom monthly plan reviewed by Yard Loop</small></button>)}</div></section>
      <section className="estimateStep"><div className="stepHead"><b>2</b><div><h2>{g.servicesLabel||'Services I may want included'}</h2><p>Pick any services you may want included. This list uses the same live service bank as the estimator.</p></div></div><div className="servicePickGrid">{services.map(s=><button type="button" key={s.id} className={form.selectedServices.includes(s.id)?'servicePick active':'servicePick'} onClick={()=>toggle(s.id)}><span>{s.name}</span><small>{s.frequency}</small><b>{form.selectedServices.includes(s.id)?'✓ Added':'Add'}</b></button>)}</div></section>
      <section className="estimateStep"><div className="stepHead"><b>3</b><div><h2>{g.formHeadline||'Request My Custom Monthly Plan'}</h2><p>{g.formSubtext||'Tell us where to reach you and what matters most.'}</p></div></div><form className="leadMiniForm" onSubmit={submit}><input required placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input required placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/><input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input placeholder="Property address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/><input placeholder="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/><select value={form.preferredContact} onChange={e=>setForm({...form,preferredContact:e.target.value})}><option>Phone call</option><option>Text message</option><option>Email</option></select><textarea placeholder={g.notesPlaceholder||'Tell us anything helpful about your property.'} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/><button className="btn" type="submit">{g.buttonText||'Request My Plan'}</button></form></section>
    </div>
    <aside className="estimateSummary"><div className="stickySummary"><p className="eyebrow">{g.heroEyebrow||'Get My Plan'}</p><h2 style={{fontSize:'clamp(28px,4vw,46px)',lineHeight:1.05}}>{g.heroHeadline||'Your home exterior. Fully handled.'}</h2><p>{g.heroSubtext||'Tell us about your property and Yard Loop will create a custom monthly plan.'}</p><div className="selectedList"><b>Selected services</b>{form.selectedServices.length?services.filter(s=>form.selectedServices.includes(s.id)).map(s=><span key={s.id}>✓ {s.name} — {s.frequency}</span>):<span>No services selected yet.</span>}</div><div className="selectedList"><b>Why this helps</b>{(g.trustBullets||[]).map(x=><span key={x}>✓ {x}</span>)}</div><p className="fine">Custom plan requests are not final quotes. Final pricing may change after property review, satellite measurement, service-provider feedback, access, safety, and scope review.</p></div></aside>
  </div>
}

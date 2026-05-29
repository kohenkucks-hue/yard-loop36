export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { hasBlobToken, readJsonBlob, writeJsonBlob } from '../../lib/blobJson'
import { sendLeadEmail } from '../../lib/leadEmail'

const LEADS_KEY = 'yard-loop-leads.json'

async function readLeads(){
  const leads = await readJsonBlob(LEADS_KEY, [])
  return Array.isArray(leads) ? leads : []
}

export async function POST(req){
  const body = await req.json().catch(()=>({}))
  const lead = { id:crypto.randomUUID(), date:new Date().toISOString(), status:body.status||'New', notes:body.notes||'', ...body }

  let stored = false
  let storageNote = ''
  let email = null

  try {
    if(hasBlobToken()){
      const leads = await readLeads()
      await writeJsonBlob(LEADS_KEY, [lead, ...leads])
      stored = true
    } else {
      storageNote = 'Blob not connected. Lead accepted but not stored in dashboard.'
    }
  } catch(e) {
    storageNote = 'Lead accepted, but Blob save failed: ' + e.message
  }

  try {
    email = await sendLeadEmail(lead)
  } catch(e) {
    email = { ok:false, note:'Email notification failed: ' + e.message }
  }

  return NextResponse.json({ ok:true, lead, stored, emailSent:Boolean(email?.ok), email, note:storageNote || undefined })
}

import nodemailer from 'nodemailer'

/**
 * Emails each website enquiry to the academy sales inbox.
 *
 * Set in Vercel, never in code (this repository is public):
 *   GMAIL_USER   the Gmail account that sends the mail
 *   GMAIL_PASS   an app password for that account
 *   ENQUIRY_TO   where enquiries arrive (optional, defaults to GMAIL_USER)
 */

const FIELDS = [
  { key: 'academy_name', label: 'Academy',           max: 120,  required: true  },
  { key: 'contact_name', label: 'Name',              max: 120,  required: true  },
  { key: 'email',        label: 'Email',             max: 254,  required: true  },
  { key: 'phone',        label: 'Phone',             max: 40,   required: false },
  { key: 'player_count', label: 'Number of players', max: 40,   required: false },
  { key: 'plan',         label: 'Interested plan',   max: 40,   required: false },
  { key: 'message',      label: 'Message',           max: 2000, required: false },
] as const

type Enquiry = Record<(typeof FIELDS)[number]['key'], string>

const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/

const reply = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, { status })

/** Returns the cleaned fields, or null when something required is missing or malformed. */
function parse(body: Record<string, unknown>): Enquiry | null {
  const enquiry = {} as Enquiry
  for (const { key, max, required } of FIELDS) {
    const raw = body[key] ?? ''
    if (typeof raw !== 'string') return null
    const value = raw.trim()
    if (value.length > max || (required && !value)) return null
    enquiry[key] = value
  }
  return EMAIL.test(enquiry.email) ? enquiry : null
}

export async function POST(request: Request): Promise<Response> {
  const body: unknown = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return reply(400, 'Invalid request')

  // Hidden field that people never see. Bots fill it in, so accept quietly and send nothing.
  if ('website' in body && body.website) return reply(200)

  const enquiry = parse(body as Record<string, unknown>)
  if (!enquiry) return reply(400, 'Please check the form')

  const { GMAIL_USER, GMAIL_PASS, ENQUIRY_TO } = process.env
  if (!GMAIL_USER || !GMAIL_PASS) {
    console.error('Enquiry not sent: GMAIL_USER or GMAIL_PASS is missing')
    return reply(500, 'Not sent')
  }

  try {
    const transport = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: GMAIL_USER, pass: GMAIL_PASS },
    })
    await transport.sendMail({
      from: { name: 'SquadOS website', address: GMAIL_USER },
      to: ENQUIRY_TO || GMAIL_USER,
      replyTo: { name: enquiry.contact_name, address: enquiry.email },
      subject: `New enquiry: ${enquiry.academy_name.replace(/\s+/g, ' ')}`,
      text: FIELDS.map(({ key, label }) => `${label}: ${enquiry[key] || '-'}`).join('\n'),
    })
    return reply(200)
  } catch (error) {
    console.error('Enquiry not sent:', error instanceof Error ? error.message : error)
    return reply(500, 'Not sent')
  }
}

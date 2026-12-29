import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import nodemailer from 'nodemailer'
import { POST } from '../api/enquiry.ts'

type Mail = { to: string; subject: string; text: string; replyTo: { address: string } }

let sent: Mail[] = []
let failSending = false
// No real mail: the transport is replaced before each request.
nodemailer.createTransport = (() => ({
  sendMail: async (mail: Mail) => {
    if (failSending) throw new Error('smtp down')
    sent.push(mail)
  },
})) as unknown as typeof nodemailer.createTransport

const VALID = { academy_name: 'City Stars', contact_name: 'Asha', email: 'asha@example.com', plan: 'Growth' }
const post = (body: unknown) =>
  POST(new Request('https://site.test/api/enquiry', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }))

beforeEach(() => {
  sent = []
  failSending = false
  process.env.GMAIL_USER = 'sender@example.com'
  process.env.GMAIL_PASS = 'test'
  delete process.env.ENQUIRY_TO
})

test('emails a valid enquiry, with replies going to the enquirer', async () => {
  assert.equal((await post(VALID)).status, 200)
  assert.equal(sent[0].to, 'sender@example.com')
  assert.equal(sent[0].replyTo.address, 'asha@example.com')
  assert.match(sent[0].text, /Academy: City Stars\n[^]*Interested plan: Growth/)
})

test('uses ENQUIRY_TO when it is set', async () => {
  process.env.ENQUIRY_TO = 'sales@example.com'
  await post(VALID)
  assert.equal(sent[0].to, 'sales@example.com')
})

test('keeps line breaks out of the subject', async () => {
  await post({ ...VALID, academy_name: 'A\r\nBcc: x@example.com' })
  assert.doesNotMatch(sent[0].subject, /[\r\n]/)
})

test('rejects bad input without sending', async () => {
  const bad = ['not json', 'null', { ...VALID, email: 'nope' }, { ...VALID, email: 'a@b.co,c@d.co' },
    { ...VALID, academy_name: ' ' }, { ...VALID, message: 'x'.repeat(2001) }, { ...VALID, phone: { a: 1 } }]
  for (const body of bad) assert.equal((await post(body)).status, 400)
  assert.equal(sent.length, 0)
})

test('drops bot submissions quietly', async () => {
  assert.equal((await post({ ...VALID, website: 'http://spam.test' })).status, 200)
  assert.equal(sent.length, 0)
})

test('reports failure when mail is not configured or not accepted', async () => {
  failSending = true
  assert.equal((await post(VALID)).status, 500)
  delete process.env.GMAIL_PASS
  assert.equal((await post(VALID)).status, 500)
})

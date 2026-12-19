import '@fontsource/bree-serif/latin-400.css'
import '@fontsource-variable/dm-sans/index.css'
import './style.css'
import * as Y from 'yjs'
import { connectNostrRoom } from './nostrSync'
import markdown from '../Manifest-voor-agentic-delivery.md?raw'

const $ = id => document.getElementById(id)
if (!/^#[a-f0-9-]{36}$/.test(location.hash)) history.replaceState(null, '', '#' + crypto.randomUUID())
window.addEventListener('hashchange', () => location.reload())
const room = location.hash.slice(1)
const doc = new Y.Doc()
const feedback = doc.getMap('feedback')
const proposals = doc.getMap('proposals')
const discussed = doc.getMap('discussed')
const nameField = $('name')
const nameKey = 'manifest-workshop:name:' + room
try { nameField.value = sessionStorage.getItem(nameKey) || '' } catch {}
const connection = connectNostrRoom({
  ydoc: doc, roomCode: room, initialName: nameField.value || 'Deelnemer',
  enableNostr: !new URLSearchParams(location.search).has('local'),
  onPeersChange() {},
  onRelayStatusChange({connected}) {
    $('status').textContent = connected ? '● Nostr verbonden' : '○ Alleen lokaal'
  }
})
const me = connection.clientId
nameField.onkeydown = event => {
  if (event.key === 'Enter') nameField.blur()
}
nameField.onchange = () => {
  const name = nameField.value.trim()
  nameField.value = name
  try { sessionStorage.setItem(nameKey, name) } catch {}
  connection.updateName(name || 'Deelnemer')
  doc.transact(() => {
    for (const [id, proposal] of proposals) {
      if (proposal?.author === me) proposals.set(id, {...proposal, name})
    }
    for (const [key, entry] of feedback) {
      if (key.endsWith(':' + me) && entry?.text) feedback.set(key, {...entry, name})
    }
  })
}
let group = false
$('share').onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href)
    $('share').textContent = 'Gekopieerd!'
    setTimeout(() => $('share').textContent = 'Link kopiëren', 2000)
  } catch { prompt('Kopieer deze workshoplink', location.href) }
}

const rows = markdown.split(/^## /m).filter(s => /^\d+ — /.test(s)).map(section => {
  const [heading, ...paragraphs] = section.split(/\n\n/)
  const [id, title] = heading.split(' — ')
  return createRow(id, title, paragraphs)
})

function createRow(id, title, paragraphs) {
  const proposed = !paragraphs
  const key = id + ':' + me
  const card = document.createElement('article')
  card.innerHTML = `<div class="row"><button class="toggle" aria-expanded="false">
    <span class="number"></span><span class="heading"></span></button>
    <span class="info"></span><button class="vote">👍</button></div>
    <div class="body" hidden><div class="copy"></div>
    <form><label>Wat wil je bespreken?<textarea maxlength="1200" required placeholder="Een vraag, een bedenking of een beter voorstel…"></textarea></label>
    <div class="actions"><button class="save">Reactie plaatsen</button><button type="button" class="remove">Verwijderen</button></div></form>
    <div class="discussion"><div class="comments"></div><button class="done"></button></div></div>`
  const el = selector => card.querySelector(selector)
  el('.number').textContent = proposed ? '✦' : id
  if (proposed) {
    card.className = 'proposed'
    el('.copy').innerHTML = '<b></b><p></p>'
  } else el('.copy').innerHTML = paragraphs.filter(p => p.trim() && p.trim() !== '---').map(p =>
    p.startsWith('### ') ? '<h3>'+p.slice(4)+'</h3>' : '<p>'+p.replace(/\*\*/g,'')+'</p>').join('')
  const input = el('textarea')
  const vote = el('.vote')
  const toggle = el('.toggle')
  const body = el('.body')
  function expand(open) {
    body.hidden = !open
    toggle.setAttribute('aria-expanded', String(open))
  }
  toggle.onclick = () => expand(body.hidden)
  vote.onclick = () => {
    if (feedback.get(key)?.agree) feedback.delete(key)
    else feedback.set(key, {agree:true})
  }
  input.oninput = () => {
    vote.disabled = !!input.value.trim() || !!feedback.get(key)?.text
    el('.save').disabled = !input.value.trim() || input.value.trim() === feedback.get(key)?.text
  }
  el('form').onsubmit = event => {
    event.preventDefault()
    if (!input.value.trim()) return
    input.value = input.value.trim()
    feedback.set(key, {text: input.value, name: nameField.value.trim(), revision: crypto.randomUUID()})
    expand(false)
  }
  el('.remove').onclick = () => {
    input.value = ''
    feedback.delete(key)
  }
  $('list').append(card)
  let previous = ''
  function update() {
    if (proposed) {
      const proposal = proposals.get(id)
      title = 'Voorstel · ' + proposal.title
      el('.copy b').textContent = 'Voorgesteld door ' + (proposal.name || 'Anoniem')
      el('.copy p').textContent = proposal.reason
    }
    el('.heading').textContent = title
    vote.setAttribute('aria-label', 'Akkoord met ' + title)
    const own = feedback.get(key)
    if (previous !== (own?.text || '')) input.value = previous = own?.text || ''
    const entries = [...feedback].filter(([k]) => k.startsWith(id+':')).map(([,v]) => v)
    const comments = entries.filter(v => typeof v?.text === 'string' && v.text)
    const likes = entries.filter(v => v?.agree).length
    const version = comments.map(v => v.revision).sort().join(',')
    const onAgenda = proposed || comments.length > 0
    const done = onAgenda && discussed.get(id) === version
    el('.done').onclick = () => done ? discussed.delete(id) : discussed.set(id, version)
    el('.done').textContent = done ? 'Opnieuw bespreken' : '✓ Besproken'
    el('.done').hidden = !onAgenda
    vote.hidden = group
    vote.setAttribute('aria-pressed', String(!!own?.agree))
    el('form').hidden = group
    el('.discussion').hidden = !group
    el('.remove').hidden = !own?.text
    el('.save').textContent = own?.text ? 'Reactie bijwerken' : 'Reactie plaatsen'
    input.oninput()
    el('.info').textContent = group
      ? [done && '✓ Besproken', comments.length && comments.length+' 💬', likes && likes+' 👍', !entries.length && 'Nog geen reactie'].filter(Boolean).join(' · ')
      : own?.text ? '✓ Reactie' : ''
    el('.comments').replaceChildren()
    if (group) for (const comment of comments) {
      const quote = document.createElement('blockquote')
      const author = document.createElement('b')
      author.textContent = typeof comment.name === 'string' && comment.name.trim() || 'Anoniem'
      quote.append(author, comment.text)
      el('.comments').append(quote)
    }
    const pending = onAgenda && !done
    card.hidden = group && !$('all').checked && !pending
    card.style.order = group && !pending ? 1 : proposed ? -1 : 0
    return group ? pending : !!own
  }
  return {update, expand, card}
}

const proposalRows = new Map()
const form = $('proposal')
form.oninput = () => {
  form.querySelector('button').disabled = !$('headline').value.trim() || !$('reason').value.trim()
}
form.onsubmit = event => {
  event.preventDefault()
  const title = $('headline').value.trim()
  const reason = $('reason').value.trim()
  if (!title || !reason) return
  const id = crypto.randomUUID()
  proposals.set(id, {title, reason, author: me, name: nameField.value.trim()})
  form.reset()
  form.oninput()
  $('suggest').open = false
  const row = proposalRows.get(id)
  row.expand(true)
  row.card.querySelector('.toggle').focus()
}

function render() {
  for (const [id, proposal] of proposals) {
    if (!proposalRows.has(id) && /^[a-f0-9-]{36}$/.test(id) &&
        typeof proposal?.title === 'string' && typeof proposal.reason === 'string') {
      proposalRows.set(id, createRow(id, proposal.title))
    }
  }
  const allRows = [...rows, ...proposalRows.values()]
  const count = allRows.filter(row => row.update()).length
  $('read').setAttribute('aria-pressed', String(!group))
  $('group').setAttribute('aria-pressed', String(group))
  $('title').textContent = group ? 'Te bespreken' : 'De principes'
  $('count').textContent = group ? count+' open' : count+' van '+allRows.length+' beoordeeld'
  $('help').textContent = group ? 'Hier vind je nieuwe voorstellen en principes met reacties. Een nieuwe reactie zet het weer op de agenda.'
    : 'Open elk principe. Akkoord zonder opmerkingen? Geef een duim. Anders laat je een reactie achter.'
  $('filter').hidden = !group
  $('empty').hidden = !group || !!count || $('all').checked
  $('empty').textContent = 'Geen openstaande bespreekpunten. Dat is nog geen unaniem akkoord. Tijd voor een kerstkransje?'
}
function switchMode(next) {
  group = next
  for (const row of [...rows, ...proposalRows.values()]) row.expand(false)
  render()
}
$('read').onclick = () => switchMode(false)
$('group').onclick = () => switchMode(true)
$('all').onchange = render
doc.on('afterTransaction', render)
render()

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { contactCategoryLabel, defaultContactCategoryId } from '../src/contact-types.ts'
import { setLang, t, tc } from '../src/i18n.ts'

test('PT-BR shows default contact category names without changing custom or renamed categories', async () => {
  await setLang('pt')
  try {
    const names = ['Emergency services', 'Medical', 'Veterinary', 'Childcare', 'Family', 'Friends', 'Neighbors', 'School', 'Work', 'Home services', 'Transportation', 'Organizations', 'Other']
    assert.deepEqual(names.map((name, i) => contactCategoryLabel({ id: defaultContactCategoryId(i + 1), name })), [
      'Serviços de emergência', 'Saúde', 'Veterinária', 'Cuidados infantis', 'Família', 'Amigos', 'Vizinhos', 'Escola', 'Trabalho', 'Serviços para casa', 'Transporte', 'Organizações', 'Outros',
    ])
    assert.equal(contactCategoryLabel({ id: 'custom', name: 'Family' }), 'Family')
    assert.equal(contactCategoryLabel({ id: defaultContactCategoryId(2), name: 'Convênio da família' }), 'Convênio da família')
    await setLang('en')
    assert.equal(contactCategoryLabel({ id: defaultContactCategoryId(2), name: 'Medical' }), 'Medical')
  } finally {
    await setLang('en')
  }
})

test('PT-BR school copy distinguishes rides, grades and a make-up day', async () => {
  await setLang('pt')
  try {
    assert.equal(t('The bus'), 'Ônibus escolar')
    assert.equal(t('{name} drops off at {time}', { name: 'Ana', time: '07:15' }), 'Ana leva à escola às 07:15')
    assert.equal(t('{name} picks up at {time}', { name: 'Ana', time: '12:00' }), 'Ana busca na escola às 12:00')
    assert.equal(t('School {start} to {end}', { start: '07:30', end: '11:55' }), 'Aulas das 07:30 às 11:55')
    assert.equal(t('Grades'), 'Notas')
    assert.equal(t('{where} · {grade} grade', { where: 'Ensino presencial', grade: '6º ano' }), 'Ensino presencial · 6º ano')
    assert.equal(tc('school', 'Time'), 'Tempo de estudo')
    assert.match(t('A snow day, a make-up day or an early release the calendars don’t have.'), /reposição de aulas/)
  } finally {
    await setLang('en')
  }
})

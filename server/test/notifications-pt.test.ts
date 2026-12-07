import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localizeLegacyFeed } from '../src/notify.ts';
import { words } from '../src/i18n.ts';

const note = (kind: string, title: string, body: string | null, source = 'system') => ({ kind, title, body, source });

test('old English chore and summary notices display in Brazilian Portuguese without rewriting saved text', () => {
  const chore = note('chore', '2 chores left today', 'Arrumar a cama, Arrumar a cama');
  assert.deepEqual(localizeLegacyFeed(chore, 'pt'), { ...chore, title: 'Faltam 2 tarefas hoje' });
  assert.equal(chore.title, '2 chores left today');
  const summary = note('summary', 'Today', '0 events · 2 chores — Check-in');
  assert.deepEqual(localizeLegacyFeed(summary, 'pt'), { ...summary, title: 'Hoje', body: '0 eventos · 2 tarefas — Check-in' });
  assert.equal(localizeLegacyFeed(summary, 'en'), summary);
  const user = note('message', 'Today', '0 events · 2 chores', 'api');
  assert.equal(localizeLegacyFeed(user, 'pt'), user);
});

test('old device owner notices keep names and translate the privacy warning', () => {
  const old = note('privacy', 'Tablet now belongs to Ana', "A grown-up's device. It opens Ana's journal, private entries too.");
  assert.deepEqual(localizeLegacyFeed(old, 'pt'), {
    ...old, title: 'Tablet agora está vinculado a Ana',
    body: 'Um dispositivo de adulto. Este dispositivo pode abrir o diário de Ana, incluindo os registros privados.',
  });
  const other = note('privacy', old.title, "It opens another user's journal, private entries too.");
  assert.equal(localizeLegacyFeed(other, 'pt'), other);
});

test('new notices use the corrected terms and plural after zero', () => {
  const { tn } = words('pt');
  assert.equal(tn(0, '{n} event', '{n} events'), '0 eventos');
  assert.equal(tn(1, '{n} chore left today', '{n} chores left today'), 'Falta 1 tarefa hoje');
  assert.equal(tn(2, '{n} chore left today', '{n} chores left today'), 'Faltam 2 tarefas hoje');
});

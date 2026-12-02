import test from 'node:test';
import assert from 'node:assert/strict';
import { getPersonInitials, isValidCommonsPortraitUrl } from './personPortrait.ts';
import { PEOPLE, getPerson, peopleFirstAppearingIn } from '../data/people.ts';

test('getPersonInitials handles single names, multi-word names, particles, and regnal numerals', () => {
  assert.equal(getPersonInitials('Aristotle'), 'A');
  assert.equal(getPersonInitials('Laozi'), 'L');
  assert.equal(getPersonInitials('Alexander the Great'), 'AG');
  assert.equal(getPersonInitials('Alaric I'), 'A');
  assert.equal(getPersonInitials('Yi I'), 'YI');
  assert.equal(getPersonInitials('Harun al-Rashid'), 'HR');
  assert.equal(getPersonInitials('al-Kamil'), 'K');
  assert.equal(getPersonInitials('King Sejong'), 'KS');
  assert.equal(getPersonInitials('The Gracchi Brothers'), 'GB');
  assert.equal(getPersonInitials('Pope Gregory VII'), 'PG');
  assert.equal(getPersonInitials('John of the Cross'), 'JC');
  assert.equal(getPersonInitials('Mary, mother of Jesus'), 'MJ');
});

test('isValidCommonsPortraitUrl validates canonical Special:FilePath URLs and rejects invalid URLs', () => {
  assert.equal(isValidCommonsPortraitUrl(null), true);
  assert.equal(
    isValidCommonsPortraitUrl(
      'https://commons.wikimedia.org/wiki/Special:FilePath/Aristotle_Altemps_Inv8575.jpg?width=400'
    ),
    true
  );
  assert.equal(isValidCommonsPortraitUrl('https://example.com/foo.jpg'), false);
  assert.equal(
    isValidCommonsPortraitUrl(
      'https://commons.wikimedia.org/wiki/Special:FilePath/Aristotle.jpg'
    ),
    false
  );
});

test('PEOPLE dataset keeps all 394 profiles with valid Wikimedia Commons portrait URLs or null', () => {
  assert.equal(PEOPLE.length, 394);
  for (const person of PEOPLE) {
    assert.equal(
      isValidCommonsPortraitUrl(person.image),
      true,
      `Invalid portrait URL for ${person.id}: ${person.image}`
    );
  }
});

test('Gombrich chapter 12 introduces Alexander the Great and Aristotle with confirmed portraits', () => {
  const ch12 = peopleFirstAppearingIn('little-history', 12);
  const alexander = ch12.find((p) => p.id === 'alexander-the-great');
  const aristotle = ch12.find((p) => p.id === 'aristotle');
  assert.ok(alexander, 'Alexander the Great should be in Gombrich Ch. 12');
  assert.ok(aristotle, 'Aristotle should be in Gombrich Ch. 12');
  assert.ok(alexander.image && alexander.image.includes('Special:FilePath/'));
  assert.ok(aristotle.image && aristotle.image.includes('Special:FilePath/'));
});

test('Mythical founders and ancient figures without surviving portraits have null image', () => {
  assert.equal(getPerson('dangun')?.image, null);
  assert.equal(getPerson('laozi')?.image, null);
  assert.equal(getPerson('attila')?.image, null);
  assert.equal(getPerson('menes')?.image, null);
});

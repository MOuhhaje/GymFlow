import test from 'node:test';
import assert from 'node:assert/strict';
import { registerMember } from '../src/members.js';
const existing = [{ name: 'Membre exemple', email: 'demo@example.com' }];
test('une inscription valide est acceptée', () => {
  assert.deepEqual(registerMember(existing, {name:'Nouveau membre', email:'NEW@example.com'}), [...existing, {name:'Nouveau membre', email:'new@example.com'}]);
  assert.equal(existing.length, 1);
});
test('un e-mail déjà utilisé est refusé (même avec des majuscules)', () => {
  assert.throws(() => registerMember(existing, {name:'Autre', email:' DEMO@example.com '}), /existe déjà/);
});
test('un e-mail vide est refusé', () => {
  assert.throws(() => registerMember([], {name:'Nouveau', email:''}), /e-mail valide/);
});
test('un e-mail invalide est refusé', () => {
  assert.throws(() => registerMember([], {name:'Nouveau', email:'incorrect'}), /e-mail valide/);
});
test('un nom vide est refusé', () => {
  assert.throws(() => registerMember([], {name:' ', email:'new@example.com'}), /nom est obligatoire/);
});

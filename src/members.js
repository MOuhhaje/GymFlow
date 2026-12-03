export function registerMember(members, input) {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  if (!name) throw new Error('Le nom est obligatoire.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Une adresse e-mail valide est obligatoire.');
  }
  // Pour la démonstration : commenter cette condition, puis relancer les tests.
  if (members.some(member => member.email.toLowerCase() === email)) {
    throw new Error('Cette adresse e-mail existe déjà.');
  }
  return [...members, { name, email }];
}

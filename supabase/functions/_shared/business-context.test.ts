import { assertEquals } from 'https://deno.land/std@0.224.0/assert/mod.ts';
import { compact, formatSections } from './business-context.ts';

Deno.test('empty answers are left out of the business context', () => {
  assertEquals(compact({ name: 'Acme', bio: '', goals: null, tags: [], nested: { a: ' ' } }), { name: 'Acme' });
});

Deno.test('a source the user has not filled in adds no section', () => {
  assertEquals(formatSections([{ title: 'Empresa', data: { company_name: 'Acme' } }, { title: 'Brand Kit', data: null }]), '## Empresa\n{"company_name":"Acme"}');
});

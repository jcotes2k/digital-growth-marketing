import { assertEquals } from 'https://deno.land/std@0.224.0/assert/mod.ts';
import { effectivePlan, planCovers } from './plan-guard.ts';

const now = new Date('2026-12-23T00:00:00Z');

Deno.test('an expired trial counts as the free plan', () => {
  assertEquals(effectivePlan({ plan: 'gold', is_trial: true, expires_at: '2026-12-20T00:00:00Z' }, now), 'free');
});

Deno.test('a running trial keeps its plan', () => {
  assertEquals(effectivePlan({ plan: 'gold', is_trial: true, expires_at: '2026-12-27T00:00:00Z' }, now), 'gold');
});

Deno.test('no subscription means free', () => {
  assertEquals(effectivePlan(null, now), 'free');
});

Deno.test('each plan opens its own tools and the cheaper ones, never the dearer ones', () => {
  assertEquals(planCovers('free', 'pro'), false);
  assertEquals(planCovers('pro', 'pro'), true);
  assertEquals(planCovers('pro', 'premium'), false);
  assertEquals(planCovers('premium', 'pro'), true);
  assertEquals(planCovers('premium', 'gold'), false);
  assertEquals(planCovers('gold', 'premium'), true);
});

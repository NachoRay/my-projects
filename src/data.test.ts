// ES/EN parity is enforced by the Text type (npm run build); here we check for empty texts and broken references.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as data from './data.ts';

test('no text is empty and placeholders are listed', () => {
  const pending = new Set<string>();
  const walk = (value: unknown, path: string): void => {
    if (typeof value === 'string') {
      assert.ok(value.trim(), `vacío: ${path}`);
      if (value.startsWith('[')) pending.add(value);
    } else if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`);
    }
  };
  walk({ ...data }, 'data');
  console.log('Still to fill in:', [...pending].join(' ') || 'nothing');
});

test('ids are unique and references are valid', () => {
  const areaIds = new Set(data.areas.map((a) => a.id));
  const tech = new Set(data.areas.flatMap((a) => a.tech));
  for (const list of [data.areas, data.jobs, data.projects]) {
    assert.equal(new Set(list.map((x) => x.id)).size, list.length);
  }
  for (const item of [...data.jobs, ...data.stack]) item.areas.forEach((id) => assert.ok(areaIds.has(id), id));
  for (const p of data.projects) p.tech.forEach((x) => assert.ok(tech.has(x), `tecnología sin área: ${x}`));
});

// The /admin editor's core. The form is built from the JSON content itself: no schema to keep in step.
// No imports, so `node --test` can run the self-check.
export type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
export type Node = { opt?: boolean; nul?: boolean } & (
  | { t: 'text' | 'number' | 'bool' | 'lines' }
  | { t: 'object'; fields: Record<string, Node> }
  | { t: 'items'; item: Node }
);
export type Choices = Record<string, Record<string, string>>; // field name → value → label

const isObj = (v: unknown): v is Record<string, Json> => typeof v === 'object' && v !== null && !Array.isArray(v);

// Merge every sample of one slot into a single field description.
export function shapeOf(samples: Json[]): Node {
  const v = samples.find((s) => s !== null && !(Array.isArray(s) && !s.length)) ?? samples.find((s) => s !== null);
  if (typeof v === 'string') return { t: 'text' };
  if (typeof v === 'number') return { t: 'number' };
  if (typeof v === 'boolean') return { t: 'bool' };
  if (isObj(v)) {
    const objs = samples.filter(isObj);
    const keys = [...new Set(objs.flatMap(Object.keys))];
    return {
      t: 'object',
      fields: Object.fromEntries(keys.map((k) => {
        const vals = objs.map((o) => o[k]);
        const n = shapeOf(vals.filter((x) => x !== undefined));
        return [k, { ...n, opt: vals.includes(undefined as never) || undefined, nul: vals.includes(null) || undefined }];
      })),
    };
  }
  const items = samples.filter(Array.isArray).flat();
  if (items.some(isObj)) return { t: 'items', item: shapeOf(items) };
  return { t: 'lines' }; // string lists, and lists empty everywhere
}

const empty = (v: unknown): boolean =>
  v === undefined || v === null || v === '' || v === false || (Array.isArray(v) ? !v.length : isObj(v) && Object.values(v).every(empty));

// Rebuild one value from the submitted form, checking choice fields. Throws a readable Error.
export function parse(node: Node, path: string, fd: FormData, choices: Choices): Json | undefined {
  const key = path.split('.').filter((p) => !/^\d+$/.test(p)).pop() ?? '';
  const pick = choices[key];
  const blank = (): Json | undefined => (node.nul ? null : node.opt ? undefined : node.t === 'lines' ? [] : '');
  switch (node.t) {
    case 'text': {
      const v = String(fd.get(path) ?? '').trim();
      if (pick && v && !(v in pick)) throw new Error(`“${v}” is not a valid ${key}.`);
      return v || blank();
    }
    case 'number': {
      const v = String(fd.get(path) ?? '').trim();
      if (!v) return node.opt ? undefined : 0;
      if (!Number.isFinite(Number(v))) throw new Error(`${key} must be a number.`);
      return Number(v);
    }
    case 'bool':
      return fd.has(path);
    case 'lines': {
      const vals = pick ? fd.getAll(path).map(String) : String(fd.get(path) ?? '').split('\n').map((s) => s.trim()).filter(Boolean);
      const bad = pick && vals.find((v) => !(v in pick));
      if (bad) throw new Error(`“${bad}” is not a valid ${key}.`);
      return vals.length ? vals : blank();
    }
    case 'object': {
      const out: Record<string, Json> = {};
      for (const [k, n] of Object.entries(node.fields)) {
        const v = parse(n, path ? `${path}.${k}` : k, fd, choices);
        if (v !== undefined) out[k] = v;
      }
      return node.opt && empty(out) ? undefined : out;
    }
    case 'items': {
      const count = Number(fd.get(`${path}.count`) ?? 0);
      const out: Json[] = [];
      for (let i = 0; i < count; i++) {
        const v = parse(node.item, `${path}.${i}`, fd, choices);
        if (!empty(v)) out.push(v as Json); // a cleared item is a removed one
      }
      return out.length ? out : blank();
    }
  }
}

// Apply one saved item to a collection (index -1 adds it), keeping slugs valid and unique.
export function save(data: Json, index: number, item: Json): Json {
  if (!Array.isArray(data)) return item;
  const list = [...data];
  if (index === -1) list.push(item);
  else if (index >= 0 && index < list.length) list[index] = item;
  else throw new Error('That item no longer exists.');
  if (isObj(item) && 'slug' in (isObj(data[0]) ? data[0] : {})) {
    const slug = item.slug;
    if (typeof slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error('Slug: use lowercase letters, numbers and hyphens, e.g. hina-farhan.');
    if (list.filter((x) => isObj(x) && x.slug === slug).length > 1) throw new Error(`Another item already uses the slug “${slug}”.`);
  }
  return list;
}

import React from 'react';

export function SkillGroup({ group }) {
  return (
    <article className="rounded border border-slate-800 bg-slate-900/40 p-5">
      <h3 className="font-bold text-slate-100">{group.category}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li
            key={item}
            className="rounded bg-slate-800 px-3 py-1 text-sm font-medium text-slate-300"
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

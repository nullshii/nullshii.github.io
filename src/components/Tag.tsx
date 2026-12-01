export function TagList({ tags }: { tags: readonly string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[0.7rem] leading-5 text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

type Props = {
  query: string;
  onChange: (value: string) => void;
};

export function TodoSearchBar({ query, onChange }: Props) {
  return (
    <input
      type="search"
      value={query}
      placeholder="アイテム名で検索"
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

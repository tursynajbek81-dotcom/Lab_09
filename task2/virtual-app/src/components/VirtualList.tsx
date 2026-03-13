import { useState, useMemo, useCallback, memo } from "react";
import { List } from "react-window";
import { generateItems } from "../utils/generateItems";

interface VirtualListProps {
  itemCount?: number;
  height?: number;
}

export function VirtualList({ itemCount = 10000, height = 500 }: VirtualListProps) {
  const [filter, setFilter] = useState("");

  // Generate items once
  const items = useMemo(() => generateItems(itemCount), [itemCount]);

  // Filter items
  const filteredItems = useMemo(() => {
    if (!filter) return items;
    return items.filter(item =>
      item.title.toLowerCase().includes(filter.toLowerCase()) ||
      item.category.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);

  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
  }, []);

  const Row = memo(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const item = filteredItems[index];
    if (!item) return null;
    return (
      <div style={style} className="list-item">
        <h4>{item.title}</h4>
        <p>{item.description}</p>
        <span className="category">{item.category}</span>
      </div>
    );
  });

  return (
    <div className="virtual-list-container">
      <input
        type="text"
        placeholder="Filter items..."
        value={filter}
        onChange={handleFilterChange}
        className="filter-input"
      />
      <div className="list-info">
        Showing {filteredItems.length} of {items.length} items
      </div>
      {/* @ts-ignore */}
      <List
        defaultHeight={height}
        rowCount={filteredItems.length}
        rowHeight={80}
        style={{ width: '100%' }}
        rowComponent={Row as any}
        rowProps={{} as any}
      />
    </div>
  );
}
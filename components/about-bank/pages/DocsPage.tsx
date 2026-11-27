import { Card, DocGrid, type DocItem } from "../ui";

export default function DocsPage({
  items,
  compact,
  lastMinHeight,
}: {
  items: DocItem[];
  compact?: boolean;
  lastMinHeight?: number;
}) {
  return (
    <Card compact={compact}>
      <DocGrid items={items} lastMinHeight={lastMinHeight} />
    </Card>
  );
}

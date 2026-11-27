import { Card, EmptyNote } from "../ui";

export default function EmptyPage({ children }: { children: string }) {
  return (
    <Card>
      <EmptyNote title="Раздел пока не заполнен">{children}</EmptyNote>
    </Card>
  );
}

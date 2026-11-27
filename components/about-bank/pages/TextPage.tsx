import { Card } from "../ui";

export default function TextPage({ paragraphs }: { paragraphs: string[] }) {
  return (
    <Card>
      <div className="space-y-4 text-base leading-6 text-[#110C30]">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Card>
  );
}

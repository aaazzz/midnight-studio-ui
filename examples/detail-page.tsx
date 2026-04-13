/**
 * Example: Detail Page using Midnight Studio UI
 *
 * This shows the standard pattern for a detail/show page.
 * Copy and adapt for your own detail views.
 */

import Link from "next/link";
import {
  Button,
  Badge,
  Card,
  CardContent,
  StatusDot,
  DetailPageLayout,
} from "@/components/ui";

type Item = {
  id: string;
  name: string;
  description: string;
  status: string;
  category: string;
  tags: string[];
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export default function ExampleDetailPage({ item }: { item: Item }) {
  return (
    <DetailPageLayout
      breadcrumb={{ label: "Items", href: "/items" }}
      title={item.name}
      description={item.description}
      actions={
        <>
          <Link href={`/items/${item.id}/edit`}>
            <Button variant="secondary">Edit</Button>
          </Link>
          <Button variant="danger">Delete</Button>
        </>
      }
      meta={
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Status
            </p>
            <Badge variant="success" className="gap-1.5">
              <StatusDot variant="success" />
              {item.status}
            </Badge>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Category
            </p>
            <p className="text-[13px] font-medium text-[var(--color-text-primary)]">
              {item.category}
            </p>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Tags
            </p>
            <div className="flex gap-1">
              {item.tags.map((t) => (
                <Badge key={t} variant="muted">{t}</Badge>
              ))}
            </div>
          </div>
        </div>
      }
      footer={
        <div className="flex gap-6 text-[11px] text-[var(--color-text-tertiary)]">
          <p>Created: {item.createdAt}</p>
          <p>Updated: {item.updatedAt}</p>
        </div>
      }
    >
      {/* Content sections — each is a direct child, spaced by space-y-6 */}
      {item.notes && (
        <div>
          <h2 className="mb-2 text-[13px] font-semibold text-[var(--color-text-primary)]">
            Notes
          </h2>
          <Card>
            <CardContent>
              <p className="whitespace-pre-wrap text-[13px] leading-relaxed text-[var(--color-text-secondary)]">
                {item.notes}
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </DetailPageLayout>
  );
}

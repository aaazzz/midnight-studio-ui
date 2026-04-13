/**
 * Example: List Page using Midnight Studio UI
 *
 * This shows the standard pattern for a data listing page.
 * Copy and adapt for your own list views.
 */

import Link from "next/link";
import {
  Button,
  Badge,
  Input,
  Select,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  EmptyState,
  ListPageLayout,
} from "@/components/ui";

// Example data type
type Item = {
  id: string;
  name: string;
  status: string;
  category: string;
  updatedAt: string;
};

export default function ExampleListPage({ items }: { items: Item[] }) {
  const statusVariant = (s: string) =>
    s === "active" ? "success" : s === "draft" ? "default" : "danger";

  return (
    <ListPageLayout
      title="Items"
      description="Manage your items"
      actions={
        <Link href="/items/new">
          <Button variant="primary">New Item</Button>
        </Link>
      }
      filters={
        <>
          <Input placeholder="Search items..." className="max-w-xs" />
          <Select className="w-40">
            <option>All statuses</option>
            <option>Active</option>
            <option>Draft</option>
          </Select>
        </>
      }
      count={{ shown: items.length, total: items.length }}
    >
      {items.length === 0 ? (
        <EmptyState message="No items yet. Create one to get started." />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Link
                    href={`/items/${item.id}`}
                    className="font-mono text-[13px] font-medium text-[var(--color-accent-hover)] hover:text-[var(--color-accent)]"
                  >
                    {item.name}
                  </Link>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant(item.status)}>
                    {item.status.toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell className="text-[var(--color-text-secondary)]">
                  {item.category}
                </TableCell>
                <TableCell className="text-[var(--color-text-tertiary)]">
                  {item.updatedAt}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </ListPageLayout>
  );
}

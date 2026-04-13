import Link from "next/link";
import {
  Button,
  Badge,
  Card,
  CardContent,
  Input,
  Select,
  Textarea,
  Label,
  Checkbox,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Tabs,
  TabsList,
  TabsTrigger,
  PageHeader,
  EmptyState,
  StatusDot,
  Spinner,
} from "@/components/ui";
import { ListPageLayout } from "@/components/ui/layouts/list-page-layout";
import { DetailPageLayout } from "@/components/ui/layouts/detail-page-layout";
import { FormPageLayout } from "@/components/ui/layouts/form-page-layout";
import { SidebarLayout, SidebarUser } from "@/components/ui/layouts/sidebar-layout";

export default function ExamplesPage() {
  return (
    <div className="space-y-16">
      {/* ── Section 1: Components Showcase ────────── */}
      <section>
        <PageHeader
          title="Component Showcase"
          description="Midnight Studio UI components"
        />

        <div className="space-y-8">
          {/* Buttons */}
          <Card>
            <CardContent>
              <h3 className="mb-4 text-[13px] font-semibold text-[var(--color-text-primary)]">
                Buttons
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="primary" size="lg">Large</Button>
                <Button variant="primary" disabled>Disabled</Button>
                <Button variant="secondary">
                  <Spinner size={14} /> Loading
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Badges */}
          <Card>
            <CardContent>
              <h3 className="mb-4 text-[13px] font-semibold text-[var(--color-text-primary)]">
                Badges
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">DEFAULT</Badge>
                <Badge variant="accent">ACCENT</Badge>
                <Badge variant="success">SUCCESS</Badge>
                <Badge variant="warning">WARNING</Badge>
                <Badge variant="danger">DANGER</Badge>
                <Badge variant="info">INFO</Badge>
                <Badge variant="muted">MUTED</Badge>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Badge variant="success" className="gap-1.5">
                  <StatusDot variant="success" /> RECEIVING
                </Badge>
                <Badge variant="warning" className="gap-1.5">
                  <StatusDot variant="warning" /> IMPLEMENTING
                </Badge>
                <Badge variant="info" className="gap-1.5">
                  <StatusDot variant="info" pulse /> DEPLOYED
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Form Elements */}
          <Card>
            <CardContent>
              <h3 className="mb-4 text-[13px] font-semibold text-[var(--color-text-primary)]">
                Form Elements
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ex-input">Text Input</Label>
                  <Input id="ex-input" placeholder="Enter value..." className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="ex-select">Select</Label>
                  <Select id="ex-select" className="mt-1.5">
                    <option>Option A</option>
                    <option>Option B</option>
                    <option>Option C</option>
                  </Select>
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor="ex-textarea">Textarea</Label>
                <Textarea id="ex-textarea" rows={3} placeholder="Write something..." className="mt-1.5" />
              </div>
              <div className="mt-4">
                <Checkbox label="I agree to the terms" />
              </div>
            </CardContent>
          </Card>

          {/* Table */}
          <div>
            <h3 className="mb-3 text-[13px] font-semibold text-[var(--color-text-primary)]">
              Table
            </h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { name: "tap_purchase", status: "success", type: "iOS", date: "2026/03/28" },
                  { name: "earn_miles", status: "warning", type: "Backend", date: "2026/03/27" },
                  { name: "open_app", status: "info", type: "Android", date: "2026/03/26" },
                ].map((row) => (
                  <TableRow key={row.name}>
                    <TableCell className="font-mono text-[12px] text-[var(--color-accent-hover)]">
                      {row.name}
                    </TableCell>
                    <TableCell>
                      <Badge variant={row.status as "success" | "warning" | "info"}>
                        {row.status.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="muted">{row.type}</Badge>
                    </TableCell>
                    <TableCell className="text-[var(--color-text-tertiary)]">
                      {row.date}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Empty State */}
          <EmptyState message="No data available. This is what an empty state looks like." />
        </div>
      </section>

      {/* ── Section 2: List Page Layout ──────────── */}
      <section>
        <h2 className="mb-6 text-lg font-semibold text-[var(--color-text-primary)]">
          Layout: List Page
        </h2>
        <div className="rounded-2xl border border-[var(--color-border-strong)] p-6">
          <ListPageLayout
            title="Products"
            description="Manage your product catalog"
            actions={<Button variant="primary">Add Product</Button>}
            filters={
              <>
                <Input placeholder="Search products..." className="max-w-xs" />
                <Select className="w-40">
                  <option>All categories</option>
                  <option>Electronics</option>
                  <option>Clothing</option>
                </Select>
              </>
            }
            count={{ shown: 3, total: 42 }}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-[var(--color-text-primary)]">Wireless Headphones</TableCell>
                  <TableCell className="font-mono text-[var(--color-text-secondary)]">$129.00</TableCell>
                  <TableCell><Badge variant="success">In Stock</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-[var(--color-text-primary)]">USB-C Cable</TableCell>
                  <TableCell className="font-mono text-[var(--color-text-secondary)]">$12.99</TableCell>
                  <TableCell><Badge variant="warning">Low</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-[var(--color-text-primary)]">Monitor Stand</TableCell>
                  <TableCell className="font-mono text-[var(--color-text-secondary)]">$79.00</TableCell>
                  <TableCell><Badge variant="danger">Out</Badge></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ListPageLayout>
        </div>
      </section>

      {/* ── Section 3: Detail Page Layout ─────────── */}
      <section>
        <h2 className="mb-6 text-lg font-semibold text-[var(--color-text-primary)]">
          Layout: Detail Page
        </h2>
        <div className="rounded-2xl border border-[var(--color-border-strong)] p-6">
          <DetailPageLayout
            breadcrumb={{ label: "Products", href: "#" }}
            title="wireless_headphones"
            subtitle="Wireless Headphones Pro"
            description="Premium noise-canceling wireless headphones with 30h battery"
            actions={
              <>
                <Button variant="secondary">Edit</Button>
                <Button variant="danger" size="sm">Delete</Button>
              </>
            }
            meta={
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">Status</p>
                  <Badge variant="success" className="gap-1.5"><StatusDot variant="success" />Active</Badge>
                </div>
                <div>
                  <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">Category</p>
                  <Badge variant="muted">Electronics</Badge>
                </div>
                <div>
                  <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">Price</p>
                  <p className="font-mono text-[13px] font-medium text-[var(--color-text-primary)]">$129.00</p>
                </div>
              </div>
            }
            footer={
              <div className="flex gap-6 text-[11px] text-[var(--color-text-tertiary)]">
                <p>Created: 2026/03/01</p>
                <p>Updated: 2026/03/28</p>
              </div>
            }
          >
            <Card>
              <CardContent>
                <p className="text-[13px] leading-relaxed text-[var(--color-text-secondary)]">
                  This is a content section inside the detail layout. Each direct child is automatically spaced with space-y-6.
                </p>
              </CardContent>
            </Card>
          </DetailPageLayout>
        </div>
      </section>

      {/* ── Section 4: Form Page Layout ──────────── */}
      <section>
        <h2 className="mb-6 text-lg font-semibold text-[var(--color-text-primary)]">
          Layout: Form Page
        </h2>
        <div className="rounded-2xl border border-[var(--color-border-strong)] p-6">
          <FormPageLayout title="New Product" description="Add a new product to the catalog">
            <div className="space-y-5">
              <div>
                <Label htmlFor="fp-name">Product Name *</Label>
                <Input id="fp-name" placeholder="Enter product name" className="mt-1.5" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fp-cat">Category</Label>
                  <Select id="fp-cat" className="mt-1.5">
                    <option>Electronics</option>
                    <option>Clothing</option>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="fp-price">Price</Label>
                  <Input id="fp-price" placeholder="0.00" className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="fp-desc">Description</Label>
                <Textarea id="fp-desc" rows={3} placeholder="Describe the product" className="mt-1.5" />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <Button variant="primary">Create</Button>
                <Button variant="ghost">Cancel</Button>
              </div>
            </div>
          </FormPageLayout>
        </div>
      </section>

      {/* ── Section 5: Sidebar Layout ────────────── */}
      <section>
        <h2 className="mb-6 text-lg font-semibold text-[var(--color-text-primary)]">
          Layout: Sidebar
        </h2>
        <div className="h-[560px] overflow-hidden rounded-2xl border border-[var(--color-border-strong)]">
          <SidebarLayout
            className="!h-[560px]"
            brand={
              <p className="text-[13px] font-semibold tracking-tight text-[var(--color-text-primary)]">
                My App
              </p>
            }
            navGroups={[
              {
                title: "Menu",
                items: [
                  {
                    label: "Dashboard",
                    href: "#",
                    active: true,
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="1.5" y="1.5" width="5" height="5" rx="1" />
                        <rect x="9.5" y="1.5" width="5" height="5" rx="1" />
                        <rect x="1.5" y="9.5" width="5" height="5" rx="1" />
                        <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
                      </svg>
                    ),
                  },
                  {
                    label: "Projects",
                    href: "#",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="12" height="12" rx="2" />
                        <path d="M2 6h12" />
                      </svg>
                    ),
                  },
                  {
                    label: "Analytics",
                    href: "#",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 13V7M6 13V3M10 13V8M14 13V5" />
                      </svg>
                    ),
                  },
                ],
              },
              {
                items: [
                  {
                    label: "Settings",
                    href: "#",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 4h3M9 4h5M2 8h7M13 8h1M2 12h1M7 12h7" />
                        <circle cx="7" cy="4" r="2" />
                        <circle cx="11" cy="8" r="2" />
                        <circle cx="5" cy="12" r="2" />
                      </svg>
                    ),
                  },
                ],
              },
            ]}
            footer={
              <SidebarUser
                name="Akira"
                role="Admin"
                actions={
                  <button className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-tertiary)] transition-colors hover:text-[var(--color-danger)]">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3M11 11l3-3-3-3M6.5 8H14" />
                    </svg>
                    <span>Sign out</span>
                  </button>
                }
              />
            }
          >
            <PageHeader title="Dashboard" description="Welcome back" />
            <Card>
              <CardContent>
                <p className="text-[13px] text-[var(--color-text-secondary)]">
                  This is the main content area of a sidebar layout. The sidebar handles navigation, branding, and user info.
                </p>
              </CardContent>
            </Card>
          </SidebarLayout>
        </div>
      </section>
    </div>
  );
}

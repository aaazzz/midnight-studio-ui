# Midnight Studio UI Kit

Portable dark UI component library for Next.js + Tailwind CSS v4.

## Quick Start

```bash
# 1. Install dependencies
npm install clsx tailwind-merge

# 2. Copy files to your project
cp globals.css        your-project/app/globals.css
cp cn.ts              your-project/lib/cn.ts
cp layout.tsx.example your-project/app/layout.tsx
mkdir -p your-project/components/ui
cp *.tsx index.ts     your-project/components/ui/

# 3. Copy CLAUDE.md.snippet into your project's CLAUDE.md
```

## Components

| Component | Description |
|-----------|-------------|
| `Button` | Primary, secondary, danger, ghost variants with sm/md/lg sizes |
| `Badge` | Status labels: default, accent, success, warning, danger, info, muted |
| `Card` | Container with CardHeader, CardContent, CardTitle subcomponents |
| `Input` | Text input with focus ring |
| `Select` | Dropdown select |
| `Textarea` | Multi-line text input |
| `Label` | Form label with FormLabel variant |
| `Checkbox` | Checkbox with optional label |
| `Table` | Full table set: Table, TableHeader, TableBody, TableRow, TableHead, TableCell |
| `Tabs` | Tab switcher: Tabs, TabsList, TabsTrigger, TabsContent |
| `PageHeader` | Page title + description + actions slot |
| `EmptyState` | Centered message in card |
| `StatusDot` | Colored dot indicator with optional pulse animation |
| `Spinner` | SVG loading spinner |

## Usage

```tsx
import { Button, Badge, Card, CardContent, Input, PageHeader } from "@/components/ui";

<PageHeader title="Events" actions={<Button variant="primary">New</Button>} />

<Card>
  <CardContent>
    <Input placeholder="Search..." />
    <Badge variant="success">Active</Badge>
  </CardContent>
</Card>
```

## Dependencies

- `clsx` + `tailwind-merge` (for `cn()` utility)
- `tailwindcss` v4
- Google Fonts: Outfit, JetBrains Mono, Noto Sans JP

## Customization

Accent color — change 3 CSS variables in `globals.css`:
```css
--color-accent: #49BCBD;
--color-accent-hover: #6ad4d5;
--color-accent-muted: rgba(73, 188, 189, 0.12);
```

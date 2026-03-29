/**
 * Example: Form Page using Midnight Studio UI
 *
 * This shows the standard pattern for a create/edit form.
 * Copy and adapt for your own forms.
 */

import {
  Button,
  Input,
  Select,
  Textarea,
  Label,
  FormPageLayout,
} from "@/components/ui";

export default function ExampleFormPage() {
  return (
    <FormPageLayout
      title="New Item"
      description="Create a new item"
    >
      <div className="space-y-5">
        {/* Text field */}
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input id="name" placeholder="Enter name" className="mt-1.5" />
        </div>

        {/* Two-column row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="category">Category</Label>
            <Select id="category" className="mt-1.5">
              <option>Select category</option>
              <option>Frontend</option>
              <option>Backend</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="priority">Priority</Label>
            <Select id="priority" className="mt-1.5">
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </Select>
          </div>
        </div>

        {/* Textarea */}
        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            rows={4}
            placeholder="Describe the item"
            className="mt-1.5"
          />
        </div>

        {/* Actions — always at the bottom of the form card */}
        <div className="flex items-center gap-3 pt-2">
          <Button variant="primary">Create</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
      </div>
    </FormPageLayout>
  );
}

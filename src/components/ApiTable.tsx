import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ComponentApiSection } from "@/components/types";

export function ApiTable({ sections }: { sections: ComponentApiSection[] }) {
  return (
    <div className="grid gap-6">
      {sections.map((section) => (
        <div key={section.name} className="grid gap-2">
          <div className="grid gap-0.5">
            <h3 className="font-mono text-sm font-semibold text-foreground">
              {section.name}
            </h3>
            {section.description && (
              <p className="text-xs text-muted-foreground">
                {section.description}
              </p>
            )}
          </div>

          <Table density="compact">
            <TableHeader>
              <TableRow>
                <TableHead className="w-40">Prop</TableHead>
                <TableHead className="w-56">Type</TableHead>
                <TableHead className="w-28">Default</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {section.props.map((prop) => (
                <TableRow key={prop.name}>
                  <TableCell className="align-top font-mono text-xs font-medium text-foreground">
                    {prop.name}
                  </TableCell>
                  <TableCell className="align-top font-mono text-xs text-info-tint-foreground break-words">
                    {prop.type}
                  </TableCell>
                  <TableCell className="align-top font-mono text-xs text-muted-foreground">
                    {prop.default ?? "—"}
                  </TableCell>
                  <TableCell className="align-top text-xs leading-relaxed text-muted-foreground">
                    {prop.description}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ))}
    </div>
  );
}

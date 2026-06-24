import React, { memo, forwardRef } from "react";

// ─── ASCIITable ───────────────────────────────────────────────
export const ASCIITable = forwardRef<HTMLTableElement, React.TableHTMLAttributes<HTMLTableElement>>(
  ({ className = "", ...props }, ref) => (
    <div className="w-full overflow-auto border border-dashed border-au-line/20">
      <table
        ref={ref}
        className={`w-full font-mono text-sm border-collapse text-left ${className}`}
        {...props}
      />
    </div>
  )
);
ASCIITable.displayName = "ASCIITable";

// ─── ASCIITableHeader ──────────────────────────────────────────
export const ASCIITableHeader = forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className = "", ...props }, ref) => (
    <thead ref={ref} className={`border-b border-dashed border-au-line/30 bg-au-line/5 ${className}`} {...props} />
  )
);
ASCIITableHeader.displayName = "ASCIITableHeader";

// ─── ASCIITableBody ────────────────────────────────────────────
export const ASCIITableBody = forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className = "", ...props }, ref) => (
    <tbody ref={ref} className={`divide-y divide-dashed divide-au-line/10 ${className}`} {...props} />
  )
);
ASCIITableBody.displayName = "ASCIITableBody";

// ─── ASCIITableRow ─────────────────────────────────────────────
export const ASCIITableRow = forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className = "", ...props }, ref) => (
    <tr
      ref={ref}
      className={`transition-colors hover:bg-au-line/5 data-[state=selected]:bg-au-line/10 ${className}`}
      {...props}
    />
  )
);
ASCIITableRow.displayName = "ASCIITableRow";

// ─── ASCIITableHead ────────────────────────────────────────────
export const ASCIITableHead = forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className = "", ...props }, ref) => (
    <th
      ref={ref}
      className={`h-10 px-4 text-left align-middle font-bold text-au-muted uppercase tracking-wider text-xs ${className}`}
      {...props}
    />
  )
);
ASCIITableHead.displayName = "ASCIITableHead";

// ─── ASCIITableCell ────────────────────────────────────────────
export const ASCIITableCell = forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className = "", ...props }, ref) => (
    <td
      ref={ref}
      className={`p-4 align-middle text-au-fg ${className}`}
      {...props}
    />
  )
);
ASCIITableCell.displayName = "ASCIITableCell";

// ─── ASCIITableCaption ─────────────────────────────────────────
export const ASCIITableCaption = forwardRef<HTMLTableCaptionElement, React.HTMLAttributes<HTMLTableCaptionElement>>(
  ({ className = "", ...props }, ref) => (
    <caption
      ref={ref}
      className={`mt-4 text-xs text-au-muted font-mono ${className}`}
      {...props}
    />
  )
);
ASCIITableCaption.displayName = "ASCIITableCaption";

// ─── Raw ASCII Table Helper ────────────────────────────────────
function generateRawTable(
  columns: { header: string; accessor: string }[],
  data: Record<string, any>[]
): string {
  const colWidths = columns.map((col) => {
    let max = col.header.length;
    data.forEach((row) => {
      const val = row[col.accessor] !== undefined ? String(row[col.accessor]) : "";
      if (val.length > max) {
        max = val.length;
      }
    });
    return max + 2;
  });

  const top = "┌" + colWidths.map((w) => "─".repeat(w)).join("┬") + "┐";
  
  const header = "│" + columns.map((col, idx) => {
    const text = col.header;
    const pad = colWidths[idx] - text.length;
    const leftPad = Math.floor(pad / 2);
    const rightPad = pad - leftPad;
    return " ".repeat(leftPad) + text + " ".repeat(rightPad);
  }).join("│") + "│";

  const mid = "├" + colWidths.map((w) => "─".repeat(w)).join("┼") + "┤";

  const rows = data.map((row) => {
    return "│" + columns.map((col, idx) => {
      const val = row[col.accessor] !== undefined ? String(row[col.accessor]) : "";
      const pad = colWidths[idx] - val.length;
      return " " + val + " ".repeat(Math.max(0, pad - 1));
    }).join("│") + "│";
  });

  const bot = "└" + colWidths.map((w) => "─".repeat(w)).join("┴") + "┘";

  return [top, header, mid, ...rows, bot].join("\n");
}

// ─── ASCIIDataTable ───────────────────────────────────────────
export interface ASCIIDataTableProps {
  columns: { header: string; accessor: string; className?: string }[];
  data: Record<string, any>[];
  caption?: string;
  className?: string;
  variant?: "table" | "raw";
}

export const ASCIIDataTable = memo(function ASCIIDataTable({
  columns,
  data,
  caption,
  className = "",
  variant = "table",
}: ASCIIDataTableProps) {
  if (variant === "raw") {
    const rawString = generateRawTable(columns, data);
    return (
      <div className={`space-y-2 overflow-auto font-mono text-sm leading-relaxed text-au-fg ${className}`}>
        {caption && <div className="text-xs text-au-muted text-center mb-1">{caption}</div>}
        <pre className="p-4 border border-dashed border-au-line/20 bg-au-surface/40 whitespace-pre">
          {rawString}
        </pre>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <ASCIITable>
        {caption && <ASCIITableCaption>{caption}</ASCIITableCaption>}
        <ASCIITableHeader>
          <ASCIITableRow>
            {columns.map((col) => (
              <ASCIITableHead key={col.accessor} className={col.className}>
                {col.header}
              </ASCIITableHead>
            ))}
          </ASCIITableRow>
        </ASCIITableHeader>
        <ASCIITableBody>
          {data.map((row, i) => (
            <ASCIITableRow key={i}>
              {columns.map((col) => (
                <ASCIITableCell key={col.accessor} className={col.className}>
                  {row[col.accessor] !== undefined ? String(row[col.accessor]) : ""}
                </ASCIITableCell>
              ))}
            </ASCIITableRow>
          ))}
        </ASCIITableBody>
      </ASCIITable>
    </div>
  );
});

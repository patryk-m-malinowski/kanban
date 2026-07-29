/**
 * A table component. Supports scrolling, selection and (coming soon) sorting.
 * Selection mode is currently single, but we may extend it to support multiple selection in the future.
 */

import React, { useEffect, useMemo, useState } from "react";

interface TableProps {
  /**
   * Must be a Columns component (AI or <thead>, please choose which one is more appropriate), followed by one or more Row components.
   */
  children: React.ReactNode;
  /**
   * Called when the selection is changed by the user.
   * The argument is an array of the IDs of the selected rows.
   */
  onChangeSelection?: (rows: string[]) => void;
  /**
   * The IDs of the rows that are currently selected.
   */
  selection: string[];
  selectionMode: "none" | "single" | "multiple";
}

/**
 * Type for the column specification objects of the table.
 */
export type ColumnProps<T = any> = {
  /**
   * A unique ID for this column.
   */
  id: string;
  /**
   * Title of column which will be displayed in the header.
   */
  title: string;

  /**
   * Whether this column is sortable.
   */
  sortable?: boolean;

  /**
   * Only relevant when sortable is true.
   * Returns a number indicating the order of the two rows.
   *
   * @param a The id of the first row to compare.
   * @param b The id of the second row to compare.
   */
  comparator?: (a: string, b: string) => number;

  /**
   * Initial column width.
   */
  width?: number | string;
  /**
   * Minimum width in pixels respected by resize.
   */
  minWidth?: number;
  /**
   * Maximum width in pixels respected by resize.
   */
  maxWidth?: number;
};

/**
 *
 * @param props children must be instances of Column component
 */
export function Columns(props: { children: React.ReactNode }) {
  return <>{props.children}</>;
}

export function Column<T = any>(props: ColumnProps<T>) {
  return <>{props.title}</>;
}

interface RowProps {
  /**
   * A unique ID for this row. This is used to identify the row when it is selected.
   */
  id: string;
  /**
   * Must be an array of Cell components
   * AI please choose whether to use a dedicated Cell component or just allow <td/>.
   */
  children: React.ReactNode;
}

export function Row(props: RowProps) {
  return <>{props.children}</>;
}

function parseChildTable(children: React.ReactNode): { columns: ColumnProps[]; rows: { id: string; cells: React.ReactNode[] }[] } {
  let columns: ColumnProps[] = [];
  let rows: { id: string; cells: React.ReactNode[] }[] = [];

  const nodes = React.Children.toArray(children);
  for (const node of nodes) {
    if (!React.isValidElement(node)) continue;

    if (node.type === Columns) {
      columns = React.Children.toArray(node.props.children)
        .filter((it): it is React.ReactElement<ColumnProps> => React.isValidElement(it) && it.type === Column)
        .map((it) => it.props);
      continue;
    }

    if (node.type === Row) {
      // AI decision: allow direct node arrays in a row rather than forcing a dedicated Cell component.
      rows.push({
        id: node.props.id,
        cells: React.Children.toArray(node.props.children),
      });
    }
  }

  return { columns, rows };
}

/**
 * A table component. Supports scrolling, selection, resizeable columns and sorting.
 * @param props
 */
export function PomidorTable(props: TableProps) {
  const parsedChildTable = useMemo(() => parseChildTable(props.children), [props.children]);
  const columns = parsedChildTable.columns;
  const rowRecords = parsedChildTable.rows.map((row) => ({ id: row.id, cells: row.cells }));//note
  const selectionMode = props.selectionMode;
  const controlledSelection = props.selection;

  const [selection, setSelection] = useState<string[]>(controlledSelection ?? []);
  const [sortState, setSortState] = useState<{ columnId: string; direction: "asc" | "desc" } | null>(null);
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

  useEffect(() => {
    if (controlledSelection) {
      setSelection(controlledSelection);
    }
  }, [controlledSelection?.join("|")]);

  function getColumnWidth(column: ColumnProps): number | string | undefined {
    if (columnWidths[column.id] != null) return columnWidths[column.id];
    return column.width;
  }

  function getMinWidth(column: ColumnProps): number {
    return column.minWidth ?? 60;
  }

  function getMaxWidth(column: ColumnProps): number {
    return column.maxWidth ?? 1200;
  }

  function startResize(column: ColumnProps, event: React.MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();

    const startX = event.clientX;
    const width = getColumnWidth(column);
    const startWidth = typeof width === "number" ? width : 160;

    const onMove = (moveEvent: MouseEvent) => {
      const delta = moveEvent.clientX - startX;
      let next = startWidth + delta;
      next = Math.max(getMinWidth(column), Math.min(getMaxWidth(column), next));
      setColumnWidths((prev) => ({ ...prev, [column.id]: next }));
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  const visibleRows = useMemo(() => {
    if (!sortState) return rowRecords;

    const column = columns.find((it) => it.id === sortState.columnId);
    if (!column || !column.sortable) return rowRecords;

    const sorted = [...rowRecords].sort((a, b) => {
      if (column.comparator) {
        return column.comparator(a.id, b.id);
      }

      const index = columns.findIndex((it) => it.id === column.id);
      const av = a.cells[index];
      const bv = b.cells[index];
      return String(av ?? "").localeCompare(String(bv ?? ""), undefined, { numeric: true, sensitivity: "base" });
    });

    if (sortState.direction === "desc") sorted.reverse();
    return sorted;
  }, [rowRecords, sortState, columns]);

  function onHeaderClick(column: ColumnProps) {
    if (!column.sortable) return;
    setSortState((prev) => {
      if (!prev || prev.columnId !== column.id) return { columnId: column.id, direction: "asc" };
      if (prev.direction === "asc") return { columnId: column.id, direction: "desc" };
      return null;
    });
  }

  function emitSelection(selectedIds: string[]) {
    if (!props.onChangeSelection) return;
    props.onChangeSelection(selectedIds);
  }

  function onRowClick(rowId: string) {
    if (selectionMode === "none") return;

    let nextSelection: string[] = [];
    if (selectionMode === "single") {
      nextSelection = [rowId];
    } else {
      const alreadySelected = selection.includes(rowId);
      nextSelection = alreadySelected ? selection.filter((it) => it !== rowId) : [...selection, rowId];
    }

    setSelection(nextSelection);
    emitSelection(nextSelection);
  }

  return (
    <div className="com-patrykmalinowski-pomidor-table overflow-y-auto max-h-full">
      <table className="w-full border-collapse table-fixed">
        <colgroup>
          {columns.map((column) => (
            <col key={column.id} style={{ width: getColumnWidth(column) }} />
          ))}
        </colgroup>
        <thead className="w-full sticky top-0 z-10">
          <tr>
            {columns.map((column) => {
              const isSorted = sortState?.columnId === column.id;
              const marker = isSorted ? (sortState?.direction === "asc" ? " ▲" : " ▼") : "";
              return (
                <th key={column.id} className="text-left relative select-none">
                  <div className={column.sortable ? "cursor-pointer pr-2" : "pr-2"} onClick={() => onHeaderClick(column)}>
                    {column.title}{marker}
                  </div>
                  <div className="absolute right-0 top-0 h-full w-2 cursor-col-resize" onMouseDown={(event) => startResize(column, event)} />
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {visibleRows.map((rowRecord) => {
            let className = "com-patrykmalinowski-pomidor-table__row";
            if (selection.includes(rowRecord.id)) {
              className += ` ${className}--selected`;
            }

            return <tr key={rowRecord.id} className={className} onClick={() => onRowClick(rowRecord.id)}>
              {rowRecord.cells}
            </tr>
            // return (
            // <tr key={rowRecord.id} className={className} onClick={() => onRowClick(rowRecord.id)}>
            //   {columns.map((column, index) => (
            //     <td key={column.id} className="text-left">
            //       {rowRecord.cells[index]}
            //     </td>
            //   ))}
            // </tr>
            // );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default PomidorTable;

/**
 * A table component. Supports scrolling, selection and (coming soon) sorting.
 * Selection mode is currently single, but we may extend it to support multiple selection in the future.
 */

import React, { useEffect, useState } from "react";

type Row = any;

/**
 * Type for the column specification objects of the table.
 */
export type Column<Row> = {
  /**
   * The key of the column. This is used to identify the column.
   */
  key: string;
  /**
   * Title of column which will be displayed in the header.
   */
  title: string;

  /**
   * Function to get the value of the column for a row.
   */
  value: ((row: Row) => string) | string;
  /**
   *
   */
  sortable?: boolean;
};


interface Props {
  columns: Column<Row>[];
  rows: Row[];
  /**
   * To set the height of the table,
   * set this property to the CSS height value.
   *
   * This component will not adjust to the height of the parent component beccause it will mess up the scroll bars.
   */
  maxHeight?: string;
  idFunction?: (row: Row) => string;
  onChangeSelection?: (rows: Row[]) => void;
}

export const DoveTable = (props: Props) => {
  let { columns, rows, onChangeSelection } = props;

  /**
   * The IDs of the selected rows.
   */
  let [selection, setSelection] = useState<string[]>([]);


  function onRowClicked(row: Row): void {
    if (!selection.length || selection[0] !== idFunction(row)) {
      let newSelection = [idFunction(row)];
      setSelection(newSelection);
      onChangeSelection?.(newSelection);
    }
  }

  /**
   * Function to get a unique id of a row.
   */
  let idFunction = props.idFunction ?? ((row: Row) => (row as any)._id);

  function getValueAtCol(col: Column<Row>, row: Row): string {
    return typeof col.value == "function"
      ? col.value(row)
      : (row as any)[col.value as string];
  }

  return <div className="dove-table" style={{ overflowY: "auto", maxHeight: props.maxHeight }}>
    <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
      <thead style={{ width: "100%", top: 0 }}>
        <tr>
          {columns.map((col) => <th style={{ textAlign: "left", width: "25%" }} key={col.key}>{col.title}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => <tr
          key={idFunction(row)}
          onClick={() => {
            onRowClicked(row);
          }}
          className={selection.find((id) => id == idFunction(row))
            ? "selected"
            : ""}
        >
          {columns.map((column) => <td key={column.key} style={{ textAlign: "left", width: "25%" }}>{getValueAtCol(column, row)}</td>)}
        </tr>)}
      </tbody>
    </table>
  </div>
};

export default DoveTable;
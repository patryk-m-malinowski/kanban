/**
 * A table component. Supports scrolling,selection and (coming soon) sorting.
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
  selectedRows?: Row[];
  onChangeSelectedRows?: (rows: Row[]) => void;
}

export const DoveTable = (props: Props) => {
  let { columns, rows, selectedRows } = props;


  function onRowClicked(row: Row): void {
    props.onChangeSelectedRows?.([row]);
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

  useEffect(() => {
    props.onChangeSelectedRows?.(
      rows.filter((row) => !!props.selectedRows?.find((it) => idFunction(it) == idFunction(row))),
    );
  }, [props.rows]);

  return <div className="dove-table" style={{ overflowY: "auto", maxHeight: props.maxHeight }}>
    <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
      <thead style={{ width: "100%", position: "sticky", top: 0 }}>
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
          className={props.selectedRows?.find((it) => idFunction(it) == idFunction(row))
            ? "selected"
            : ""}
        >
          {columns.map((column) => <td style={{ textAlign: "left", width: "25%" }}>{getValueAtCol(column, row)}</td>)}
        </tr>)}
      </tbody>
    </table>
  </div>
};

export default DoveTable;
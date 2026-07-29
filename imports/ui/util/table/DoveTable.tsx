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
  value: ((row: Row) => React.ReactNode) | React.ReactNode;
  /**
   * Currently not used
   */
  sortable?: boolean;
  width?: number | string;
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
  selectedRows?: Row[];
}

export const DoveTable = (props: Props) => {
  let { columns, rows, onChangeSelection, selectedRows } = props;

  /**
   * Function to get a unique id of a row.
   */
  let idFunction = props.idFunction ?? ((row: Row) => (row as any)._id);

  /**
   * The IDs of the selected rows.
   */
  let [selection, setSelection] = useState<string[]>([]);

  let controlledSelection = selectedRows?.map((row) => idFunction(row)) ?? null;

  useEffect(() => {
    if (controlledSelection) {
      setSelection(controlledSelection);
    }
  }, [controlledSelection?.join("|")]);


  function onRowClicked(row: Row): void {
    if (!selection.length || selection[0] !== idFunction(row)) {
      let newSelection = [idFunction(row)];
      setSelection(newSelection);
      onChangeSelection?.([row]);
    }
  }

  function getValueAtCol(col: Column<Row>, row: Row): React.ReactNode {
    return typeof col.value == "function"
      ? col.value(row)
      : (row as any)[col.value as string];
  }

  return <div className="com-patrykmalinowski-pomidor-table overflow-y-auto" style={{ maxHeight: props.maxHeight }}>
    <table className="w-full border-collapse table-fixed">
      <thead className="w-full sticky top-0">
        <tr>
          {columns.map((col) => <th className="text-left w-1/4" style={{ width: col.width }} key={col.key}>{col.title}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          let selected = selection.find((id) => id == idFunction(row));
          let classname = "com-patrykmalinowski-pomidor-table__row";
          if (selected) {
            classname += ` ${classname}--selected`;
          }
          return (<tr
            key={idFunction(row)}
            onClick={() => onRowClicked(row)}
            className={classname}
          >
            {columns.map((column) => <td key={column.key} className="text-left w-1/4 text-ellipsis overflow-hidden">{getValueAtCol(column, row)}</td>)}
          </tr>);
        })}
      </tbody>
    </table>
  </div>
};

export default DoveTable;
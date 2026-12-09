import React from 'react';
import { groupByClass } from '@/utils/LegendStore/shared/groupByClass';

type Props<T extends { Class: string }> = {
  rows: T[];
  columns: number;
  renderTable: (groups: { cls: string; rows: T[] }[]) => React.ReactNode;
};

export default function ClassGroups<T extends { Class: string }>({
  rows,
  columns,
  renderTable,
}: Props<T>) {
  const groups = groupByClass(rows);

  if (!groups.length) {
    return (
      <table className="responsiveTable">
        <tbody>
          <tr>
            <td colSpan={columns} className="no-results">
              No results found.
            </td>
          </tr>
        </tbody>
      </table>
    );
  }

  return <>{renderTable(groups)}</>;
}
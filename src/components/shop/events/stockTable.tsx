import type { ReactNode } from 'react';

interface Props {
  title: string;
  note?: string;
  columns: string[];
  rows: ReactNode[][];
}

export default function StockTable({ title, note, columns, rows }: Props) {
  if (!rows.length) return null;

  return (
    <>
      <h3 className="eventHeading">{title}</h3>
      {note && <p className="shopNote">{note}</p>}
      <table className="eventTable shopTable">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, row) => (
            <tr key={row}>
              {cells.map((cell, index) => (
                <td key={columns[index]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
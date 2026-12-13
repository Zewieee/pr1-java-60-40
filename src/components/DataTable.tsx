import React from 'react';
import { TableBlock } from '../types';

export const DataTable: React.FC<{ table: TableBlock }> = ({ table }) => (
  <div className="table-wrap">
    <table className="data-table">
      <caption>{table.caption}</caption>
      <thead>
        <tr>
          {table.headers.map((h, i) => (
            <th key={i}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, ri) => (
          <tr key={ri}>
            {row.map((cell, ci) => (
              <td key={ci} className={ci === 0 ? 'font-mono' : undefined}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

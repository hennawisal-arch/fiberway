import React from 'react';
import './DataTable.css';

/**
 * columns: [{ key, label, render?(row) }]
 */
export default function DataTable({ columns, rows, loading, emptyMessage = 'No records yet.' }) {
  if (loading) return <p className="data-table__state">Loading…</p>;
  if (!rows.length) return <p className="data-table__state">{emptyMessage}</p>;

  return (
    <div className="data-table__wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={row._id || idx}>
              {columns.map((col) => (
                <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

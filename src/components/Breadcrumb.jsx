import React from 'react';
import { Link } from 'react-router-dom';

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
      <ol
        style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 8,
          fontSize: 13,
          color: 'var(--color-text-muted)',
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              {item.to && !isLast ? (
                <Link to={item.to} style={{ color: 'var(--color-text-muted)', minHeight: 'auto' }}>
                  {item.label}
                </Link>
              ) : (
                <span style={{ color: 'var(--color-text)', fontWeight: isLast ? 600 : 400 }}>
                  {item.label}
                </span>
              )}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

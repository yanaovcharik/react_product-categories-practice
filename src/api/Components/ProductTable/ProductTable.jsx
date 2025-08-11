import ProductRow from '../ProductRow/ProductRow';

export default function ProductTable({
  products,
  sortColumn,
  sortOrder,
  onSort,
}) {
  const getSortIcon = column => {
    if (sortColumn !== column) {
      return 'fas fa-sort';
    }

    return sortOrder === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down';
  };

  return (
    <table
      data-cy="ProductTable"
      className="table is-striped is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              ID
              <a href="#/" onClick={() => onSort('id')}>
                <span className="icon">
                  <i data-cy="SortIcon" className={getSortIcon('id')} />
                </span>
              </a>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              Product
              <a href="#/" onClick={() => onSort('name')}>
                <span className="icon">
                  <i data-cy="SortIcon" className={getSortIcon('name')} />
                </span>
              </a>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              Category
              <a href="#/" onClick={() => onSort('category')}>
                <span className="icon">
                  <i data-cy="SortIcon" className={getSortIcon('category')} />
                </span>
              </a>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-now-rap">
              User
              <a href="#/" onClick={() => onSort('user')}>
                <span className="icon">
                  <i data-cy="SortIcon" className={getSortIcon('user')} />
                </span>
              </a>
            </span>
          </th>
        </tr>
      </thead>

      <tbody>
        {products.map(p => (
          <ProductRow key={p.id} product={p} />
        ))}
      </tbody>
    </table>
  );
}

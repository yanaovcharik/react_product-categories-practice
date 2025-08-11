export default function ProductRow({ product }) {
  return (
    <tr data-cy="Product">
      <td className="has-text-weight-bold" data-cy="ProductId">
        {product.id}
      </td>

      <td data-cy="ProductName">{product.name}</td>
      <td data-cy="ProductCategory">
        {product.category?.icon && (
          <span className="icon is-small">
            <i className={`fas fa-${product.category.icon}`} />
          </span>
        )}
        {product.category?.title}
      </td>

      <td
        data-cy="ProductUser"
        className={
          product.user?.sex === 'f' ? 'has-text-danger' : 'has-text-link'
        }
      >
        {product.user?.name}
      </td>
    </tr>
  );
}

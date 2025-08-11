/* eslint-disable jsx-a11y/accessible-emoji */
import React from 'react';
import './App.scss';
import { useState } from 'react';
import cn from 'classnames';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';
import ProductTable from './api/Components/ProductTable/ProductTable';

const products = productsFromServer.map(product => {
  const category = categoriesFromServer.find(c => c.id === product.categoryId);
  const user = category
    ? usersFromServer.find(u => u.id === category.ownerId)
    : null;

  return {
    ...product,
    category,
    user,
  };
});

export const App = () => {
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedCategoryId, setselectedCategoryId] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [sortColumn, setSortColumn] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');

  const handleCategoryClick = categoryId => {
    setselectedCategoryId(prevId => {
      if (prevId.includes(categoryId)) {
        return prevId.filter(id => id !== categoryId);
      }

      return [...prevId, categoryId];
    });
  };

  const handleResetFilters = () => {
    setSelectedUserId(null);
    setSearchQuery('');
    setselectedCategoryId([]);
    setSortColumn(null);
    setSortOrder('asc');
  };

  const handleSort = column => {
    if (sortColumn !== column) {
      setSortColumn(column);
      setSortOrder('asc');
    } else if (sortOrder === 'asc') {
      setSortOrder('desc');
    } else {
      setSortColumn(null);
      setSortOrder(null);
    }
  };

  let visibleProducts = products;

  if (selectedUserId !== null) {
    visibleProducts = visibleProducts.filter(
      p => p.user?.id === selectedUserId,
    );
  }

  if (searchQuery.trim() !== '') {
    visibleProducts = visibleProducts.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()),);
  }

  if (selectedCategoryId.length > 0) {
    visibleProducts = visibleProducts.filter(p =>
      selectedCategoryId.includes(p.category?.id),);
  }

  if (sortColumn && sortOrder) {
    visibleProducts.sort((a, b) => {
      let aValue;
      let bValue;

      switch (sortColumn) {
        case 'id':
          aValue = a.id;
          bValue = b.id;
          break;
        case 'name':
          aValue = a.name;
          bValue = b.name;
          break;
        case 'category':
          aValue = a.category?.title || '';
          bValue = b.category?.title || '';
          break;
        case 'user':
          aValue = a.user?.name || '';
          bValue = b.user?.name || '';
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;

      return 0;
    });
  }

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Product Categories</h1>

        <div className="block">
          <nav className="panel">
            <p className="panel-heading">Filters</p>

            <p className="panel-tabs has-text-weight-bold">
              <a
                data-cy="FilterAllUsers"
                href="#/"
                className={selectedUserId === null ? 'is-active' : ''}
                onClick={() => setSelectedUserId(null)}
              >
                All
              </a>

              {usersFromServer.map(user => (
                <a
                  key={user.id}
                  data-cy="FilterUser"
                  href="#/"
                  className={selectedUserId === user.id ? 'is-active' : ''}
                  onClick={() => setSelectedUserId(user.id)}
                >
                  {user.name}
                </a>
              ))}
            </p>

            <div className="panel-block">
              <p className="control has-icons-left has-icons-right">
                <input
                  data-cy="SearchField"
                  type="text"
                  className="input"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />

                <span className="icon is-left">
                  <i className="fas fa-search" aria-hidden="true" />
                </span>

                {searchQuery && (
                  <span className="icon is-right">
                    {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
                    <button
                      data-cy="ClearButton"
                      type="button"
                      className="delete"
                      onClick={() => setSearchQuery('')}
                    />
                  </span>
                )}
              </p>
            </div>

            <div className="panel-block is-flex-wrap-wrap">
              <a
                href="#/"
                data-cy="AllCategories"
                className={cn('button is-success mr-6', {
                  'is-outlined': selectedCategoryId.length > 0,
                })}
                onClick={() => setselectedCategoryId([])}
              >
                All
              </a>

              {categoriesFromServer.map(category => (
                <a
                  data-cy="Category"
                  key={category.id}
                  className={cn('button mr-2 my-1', {
                    'is-info': selectedCategoryId.includes(category.id),
                  })}
                  href="#/"
                  onClick={() => handleCategoryClick(category.id)}
                >
                  {category.title}
                </a>
              ))}
            </div>

            <div className="panel-block">
              <a
                data-cy="ResetAllButton"
                href="#/"
                className="button is-link is-outlined is-fullwidth"
                onClick={handleResetFilters}
              >
                Reset all filters
              </a>
            </div>
          </nav>
        </div>

        <div className="box table-container">
          {visibleProducts.length > 0 ? (
            <ProductTable
              products={visibleProducts}
              sortColumn={sortColumn}
              sortOrder={sortOrder}
              onSort={handleSort}
            />
          ) : (
            <p data-cy="NoMatchingMessage">
              No products matching selected criteria
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import './App.css';
import { getNumbers } from './utils';
import { Pagination } from './components/Pagination';
import { useSearchParams } from 'react-router-dom';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const items: string[] = getNumbers(1, 42).map(n => `Item ${n}`);

export const App: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = () => {
    return searchParams.get('page') !== null
      ? Number(searchParams.get('page'))
      : 1;
  };

  const perPageFromUrl = () => {
    return searchParams.get('perPage') !== null
      ? Number(searchParams.get('perPage'))
      : 5;
  };

  const [selectItemsPerPage, setselectItemsPerPage] =
    useState<number>(perPageFromUrl);
  const [currentPage, setcurrentPage] = useState<number>(pageFromUrl);

  const startIndexItems = (currentPage - 1) * selectItemsPerPage;
  const endIndexItems = startIndexItems + selectItemsPerPage;
  const itemOnPage = items.slice(startIndexItems, endIndexItems);

  useEffect(() => {
    setSearchParams({
      page: String(currentPage),
      perPage: String(selectItemsPerPage),
    });
  }, [currentPage, selectItemsPerPage, setSearchParams]);

  return (
    <div className="container">
      <h1>Items with Pagination</h1>

      <p className="lead" data-cy="info">
        Page {currentPage} (items {startIndexItems + 1} -{' '}
        {Math.min(endIndexItems, items.length)} of {items.length})
      </p>

      <div className="form-group row">
        <div className="col-3 col-sm-2 col-xl-1">
          <select
            data-cy="perPageSelector"
            id="perPageSelector"
            className="form-control"
            value={selectItemsPerPage}
            onChange={event => {
              setselectItemsPerPage(Number(event.target.value));
              setcurrentPage(1);
            }}
          >
            <option value="3">3</option>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>

        <label htmlFor="perPageSelector" className="col-form-label col">
          items per page
        </label>
      </div>

      {/* Move this markup to Pagination */}
      <Pagination
        total={items.length}
        perPage={selectItemsPerPage}
        currentPage={currentPage}
        onPageChange={page => {
          setcurrentPage(page);
        }}
      />
      <ul>
        {itemOnPage.map(item => {
          return (
            <li data-cy="item" key={item}>
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default App;

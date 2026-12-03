import React, { useState } from 'react';
import './App.css';
import { getNumbers } from './utils';
import { Pagination } from './components/Pagination';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const items = getNumbers(1, 42).map(n => `Item ${n}`);

export const App: React.FC = () => {
  const [pageCurrent, setPageCurrent] = useState(1);
  const [elOnPage, setElOnPage] = useState(5);
  // console.log(pageCurrent); // perevirka)

  const total = items.length;
  const last = pageCurrent * elOnPage;
  const first = last - elOnPage;

  const from = first + 1;
  const to = Math.min(last, total);

  const visibleItems = items.slice(first, last);

  // console.log('page:', pageCurrent, 'perPage:', elOnPage); // perevirka)

  return (
    <div className="container">
      <h1>Items with Pagination</h1>

      <p className="lead" data-cy="info">
        {/* Page 1 (items 1 - 5 of 42) */}
        Page {pageCurrent} (items {from} - {to} of 42)
      </p>

      <div className="form-group row">
        <div className="col-3 col-sm-2 col-xl-1">
          <select
            data-cy="perPageSelector"
            id="perPageSelector"
            className="form-control"
            value={elOnPage}
            onChange={event => {
              const valueNumber = Number(event.target.value);

              setElOnPage(valueNumber);
              setPageCurrent(1);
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
        total={42}
        perPage={elOnPage}
        currentPage={pageCurrent}
        onPageChange={numPage => setPageCurrent(numPage)}
      />

      <ul>
        {visibleItems.map(el => (
          <li key={el} data-cy="item">
            {el}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;

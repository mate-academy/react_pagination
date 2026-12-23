import React from 'react';
import { getNumbers } from '../../utils';
interface Props {
  total: number;
  perPage: number;
  currentPage?: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<Props> = ({
  total,
  perPage,
  currentPage = 1,
  onPageChange,
}) => {
  const numberOfPages = Math.ceil(total / perPage);
  const arrOfPages = getNumbers(1, numberOfPages);

  const isLastPage = currentPage === arrOfPages.at(-1);
  const isFirstPage = currentPage === arrOfPages[0];

  return (
    <ul className="pagination">
      <li
        className={
          currentPage !== arrOfPages[0] ? 'page-item' : 'page-item disabled'
        }
      >
        <a
          data-cy="prevLink"
          className="page-link"
          href={`#${currentPage}`}
          aria-disabled={isFirstPage ? 'true' : 'false'}
          onClick={() => {
            if (!isFirstPage) {
              onPageChange(currentPage - 1);
            }
          }}
        >
          «
        </a>
      </li>
      {arrOfPages.map(page => {
        return (
          <li
            key={page}
            className={currentPage === page ? 'page-item active' : 'page-item'}
          >
            <a
              data-cy="pageLink"
              className="page-link"
              href={`#${page}`}
              onClick={() => {
                if (currentPage !== page) {
                  onPageChange(page);
                }
              }}
            >
              {page}
            </a>
          </li>
        );
      })}
      <li
        className={
          currentPage !== arrOfPages.at(-1) ? 'page-item' : 'page-item disabled'
        }
      >
        <a
          data-cy="nextLink"
          className="page-link"
          href={`#${currentPage}`}
          aria-disabled={isLastPage ? 'true' : 'false'}
          onClick={() => {
            if (!isLastPage) {
              onPageChange(currentPage + 1);
            }
          }}
        >
          »
        </a>
      </li>
    </ul>
  );
};

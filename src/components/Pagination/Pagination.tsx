import { getNumbers } from "../../utils";

type Props = {
  total: number;
  perPage: number;
  currentPage?: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ total, perPage, currentPage = 1, onPageChange }: Props) => {
  const amountOfPages = Math.ceil(total / perPage);

  const arrayOfPages = getNumbers(1, amountOfPages);

  return (
    <ul className="pagination">
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <a
            data-cy="prevLink"
            className="page-link"
            href="#prev"
            aria-disabled={currentPage === 1 ? 'true' : 'false'}
            onClick={() => {
              if (currentPage !== 1) {
                onPageChange(currentPage - 1)
              }
            }}
            >
            «
          </a>
        </li>

        {arrayOfPages.map((page) => (
          <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
            <a
            data-cy="pageLink"
            className="page-link"
            href={`#${page}`}
            onClick={() => {
              if (page !== currentPage) {
                onPageChange(page);
              }
            }}>
              {page}
            </a>
          </li>
        ))}

        <li className={`page-item ${currentPage === amountOfPages ? 'disabled' : ''}`}>
          <a
            data-cy="nextLink"
            className="page-link"
            href="#next"
            aria-disabled={currentPage === amountOfPages ? 'true' : 'false'}
            onClick={() => {
              if (currentPage !== amountOfPages) {
                onPageChange(currentPage + 1);
              }
            }}>
            »
          </a>
        </li>
      </ul>
  );
};

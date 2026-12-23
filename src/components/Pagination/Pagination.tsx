type PaginationT = {
  total: number;
  perPage: number;
  currentPage?: number;
  onPageChange: (page: number) => void;
};

export const Pagination: React.FC<PaginationT> = ({
  total,
  perPage,
  currentPage = 1,
  onPageChange,
}) => {
  const pageItemsNumb = Math.ceil(total / perPage);
  const cantUsePrevLink = currentPage === 1;
  const cantUseNextLink = currentPage === pageItemsNumb;
  const pageItems: number[] = Array.from(
    { length: pageItemsNumb },
    (_, index) => index + 1,
  );

  return (
    <ul className="pagination">
      <li className={`page-item ${cantUsePrevLink ? 'disabled' : ''}`}>
        <a
          data-cy="prevLink"
          className="page-link"
          href="#prev"
          aria-disabled={cantUsePrevLink ? true : false}
          onClick={() => {
            if (!cantUsePrevLink) {
              onPageChange(currentPage - 1);
            }
          }}
        >
          «
        </a>
      </li>
      {pageItems.map(item => {
        return (
          <li
            className={`page-item ${currentPage === item ? 'active' : ''}`}
            key={item}
          >
            <a
              data-cy="pageLink"
              className="page-link"
              href="#item"
              onClick={() => {
                if (item !== currentPage) {
                  onPageChange(item);
                }
              }}
            >
              {item}
            </a>
          </li>
        );
      })}
      <li className={`page-item ${cantUseNextLink ? 'disabled' : ''}`}>
        <a
          data-cy="nextLink"
          className="page-link"
          href="#next"
          aria-disabled={cantUseNextLink ? true : false}
          onClick={() => {
            if (!cantUseNextLink) {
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

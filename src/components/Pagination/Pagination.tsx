import { getNumbers } from '../../utils';
import cn from 'classnames';

type Props = {
  total: number;
  perPage: number;
  currentPage?: number;
  onPageChange: (page: number) => void;
};

export const Pagination = ({
  total,
  perPage,
  currentPage = 1,
  onPageChange,
}: Props) => {
  const pageTotal = Math.ceil(total / perPage);
  const arr = getNumbers(1, pageTotal);
  const first = 1;
  const last = pageTotal;

  return (
    <ul className="pagination">
      <li className={cn('page-item', { disabled: currentPage === first })}>
        <a
          data-cy="prevLink"
          className="page-link"
          href="#prev"
          aria-disabled={currentPage === first}
          onClick={event => {
            event.preventDefault();

            if (currentPage !== first) {
              onPageChange(currentPage - 1);
            }
          }}
        >
          «
        </a>
      </li>

      {arr.map(num => (
        <li
          key={num}
          className={cn('page-item', { active: num === currentPage })}
        >
          <a
            data-cy="pageLink"
            className="page-link"
            href={`#${num}`}
            onClick={event => {
              event.preventDefault();

              if (num !== currentPage) {
                onPageChange(num);
              }
            }}
          >
            {num}
          </a>
        </li>
      ))}

      <li className={cn('page-item', { disabled: currentPage === last })}>
        <a
          data-cy="nextLink"
          className="page-link"
          href="#next"
          aria-disabled={currentPage === last}
          onClick={event => {
            event.preventDefault();

            if (currentPage !== last) {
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

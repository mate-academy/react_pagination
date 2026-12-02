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

  if (currentPage) {
  }

  return (
    <ul className="pagination">
      <li className="page-item disabled">
        <a
          data-cy="prevLink"
          className="page-link"
          href="#prev"
          aria-disabled="true"
        >
          «
        </a>
      </li>

      {arr.map(num => {
        return (
          <li
            key={num}
            className={cn('page-item', { active: num === currentPage })}
          >
            <a data-cy="pageLink" className="page-link" href={`#${num}`}>
              {num}
            </a>
          </li>
        );
      })}

      <li className="page-item">
        <a
          data-cy="nextLink"
          className="page-link"
          href="#next"
          aria-disabled="false"
        >
          »
        </a>
      </li>
    </ul>
  );
};

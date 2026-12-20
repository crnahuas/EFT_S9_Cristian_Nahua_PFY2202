import { Link } from "react-router";
import { dateLabel } from "../utils/scenarios.js";
export default function LoanList({ loans }) {
  return (
    <div className="loan-list">
      {loans.map((loan) => (
        <article className="loan-row" key={loan.id} data-testid="loan-row">
          <Link
            className="loan-cover"
            to={`/libros/${loan.book.id}`}
            aria-label={`Ver libro: ${loan.book.title}`}
          >
            <img src={`${import.meta.env.BASE_URL}${loan.book.cover}`} alt="" />
          </Link>
          <div className="loan-book">
            <span
              className={`badge ${loan.status === "overdue" ? "badge-warm" : ""}`}
            >
              {loan.status === "returned"
                ? "Devuelto"
                : loan.status === "overdue"
                  ? "Plazo vencido"
                  : "En préstamo"}
            </span>
            <h3>
              <Link to={`/libros/${loan.book.id}`}>{loan.book.title}</Link>
            </h3>
            <p>{loan.book.author}</p>
            <p className="isbn">ISBN {loan.book.isbn}</p>
          </div>
          <dl className="loan-dates">
            <div>
              <dt>Fecha de préstamo</dt>
              <dd>{dateLabel(loan.borrowedAt)}</dd>
            </div>
            <div>
              <dt>Devolución prevista</dt>
              <dd>{dateLabel(loan.dueAt)}</dd>
            </div>
            {loan.returnedAt && (
              <div>
                <dt>Devuelto el</dt>
                <dd>{dateLabel(loan.returnedAt)}</dd>
              </div>
            )}
          </dl>
        </article>
      ))}
    </div>
  );
}

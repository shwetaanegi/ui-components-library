import "./Card.css";

export default function Card({ title, children, footer }) {
  return (
    <article className="card">
      {title && <h2 className="card-title">{title}</h2>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </article>
  );
}
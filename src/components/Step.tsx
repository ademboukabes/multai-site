export function Step({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <li className="step">
      <span className="step__number t-strong">{number}</span>
      <h3 className="t-h4">{title}</h3>
      <p className="t-small">{body}</p>
    </li>
  );
}

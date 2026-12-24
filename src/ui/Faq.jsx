/* Questions that open one by one, with native disclosure elements. */
import Icon from "./Icon";

export default function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>
            <h3>{question}</h3>
            <Icon name="plus" />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

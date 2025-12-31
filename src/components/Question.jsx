export default function Question({ data, index, onSelect }) {
  return (
    <div className="question">
      <h3 dangerouslySetInnerHTML={{ __html: data.question }} />

      <div className="options">
        {data.answers.map((ans) => {
          const selected = data.selected === ans;

          return (
            <button
              key={ans}
              className={`option ${selected ? "selected" : ""}`}
              onClick={() => onSelect(index, ans)}
              dangerouslySetInnerHTML={{ __html: ans }}
            />
          );
        })}
      </div>
      <hr />
    </div>
  );
}

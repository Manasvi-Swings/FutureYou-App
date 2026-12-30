import { Sparkles } from "lucide-react";
import { formatLetterDate } from "../utils/date.js";

export function FutureLetterPage({
  pageHeadingRef,
  title,
  today,
  futureLetter,
  letterVersion,
  aiLetter,
  aiError,
  isGenerating,
  goalsCount,
  onGenerateAiLetter,
  onNextReflection
}) {
  return (
    <section className="page-wrap letter-wrap" aria-labelledby="letter-heading">
      <div className="overline">A message to the person you're becoming</div>
      <h1 id="letter-heading" className="page-title" ref={pageHeadingRef} tabIndex={-1}>
        {title}
      </h1>
      <p className="page-description">
        A letter shaped by your habits, goals and the progress you're making.
      </p>

      <article className="letter-card">
        <div className="letter-date">{formatLetterDate(today)}</div>

        {aiLetter ? (
          <p className="ai-letter-body">{aiLetter}</p>
        ) : (
          <>
            <h2>Dear me,</h2>
            {futureLetter.map((paragraph, index) => (
              <p key={`${letterVersion}-${index}`}>{paragraph}</p>
            ))}
            <h3>Keep going.</h3>
            <div className="letter-signature">From the you of today.</div>
          </>
        )}
      </article>

      <div className="letter-actions">
        <button
          type="button"
          className="primary-btn"
          onClick={onGenerateAiLetter}
          disabled={isGenerating}
        >
          <Sparkles size={16} aria-hidden="true" />
          {isGenerating ? "Writing your letter..." : "Generate with AI"}
        </button>

        <button
          type="button"
          className="light-btn"
          onClick={onNextReflection}
          disabled={isGenerating}
        >
          Show another reflection
        </button>
      </div>

      {aiError && (
        <p role="alert" className="letter-hint">{aiError}</p>
      )}

      {goalsCount === 0 && (
        <p className="letter-hint">
          Add your goals and progress updates to make this letter more personal.
        </p>
      )}
    </section>
  );
}

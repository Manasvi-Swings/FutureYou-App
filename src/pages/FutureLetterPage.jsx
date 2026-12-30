import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { LETTER_TONES } from "../constants/theme.js";
import { formatLetterDate } from "../utils/date.js";

export function FutureLetterPage({
  pageHeadingRef,
  title,
  today,
  futureLetter,
  letterVersion,
  tone = "encouraging",
  onToneChange,
  aiLetter,
  aiError,
  isGenerating,
  goalsCount,
  archive = [],
  onGenerateAiLetter,
  onNextReflection,
  onSaveToArchive,
  onDeleteArchivedLetter
}) {
  const [copied, setCopied] = useState(false);

  const plainTextLetter = aiLetter
    ? aiLetter
    : ["Dear me,", ...futureLetter, "Keep going.", "From the you of today."].join("\n\n");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(plainTextLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="page-wrap letter-wrap" aria-labelledby="letter-heading">
      <div className="overline">A message to the person you're becoming</div>
      <h1 id="letter-heading" className="page-title" ref={pageHeadingRef} tabIndex={-1}>
        {title}
      </h1>
      <p className="page-description">
        A letter shaped by your habits, goals and the progress you're making.
      </p>

      <div className="letter-toolbar">
        <div className="filter-pills" role="group" aria-label="Letter tone">
          {LETTER_TONES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter-pill ${tone === item.id ? "is-active" : ""}`}
              aria-pressed={tone === item.id}
              onClick={() => onToneChange?.(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button type="button" className="subtle-btn" onClick={handleCopy}>
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {copied ? "Copied" : "Copy letter"}
        </button>
      </div>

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

        {onSaveToArchive && (
          <button
            type="button"
            className="light-btn"
            onClick={() => onSaveToArchive(plainTextLetter, tone, aiLetter ? "AI" : "Local")}
            disabled={isGenerating}
          >
            Save to archive
          </button>
        )}
      </div>

      {aiError && (
        <p role="alert" className="letter-hint">{aiError}</p>
      )}

      {goalsCount === 0 && (
        <p className="letter-hint">
          Add your goals and progress updates to make this letter more personal.
        </p>
      )}

      {archive.length > 0 && (
        <section className="letter-archive" aria-label="Saved letters">
          <div className="overline">Saved reflections</div>
          <h2>Letter archive</h2>
          <div className="archive-list">
            {archive.map((entry) => (
              <article className="archive-card" key={entry.id}>
                <div className="archive-card-head">
                  <span className="note-date">
                    {entry.date} · {entry.tone} · {entry.source}
                  </span>
                  {onDeleteArchivedLetter && (
                    <button
                      type="button"
                      className="subtle-btn"
                      onClick={() => onDeleteArchivedLetter(entry.id)}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <p className="ai-letter-body">{entry.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

import { useRef } from "react";
import { Download, Upload } from "lucide-react";

export function DataControls({ onExport, onImport }) {
  const inputRef = useRef(null);

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      onImport(text);
    } catch {
      onImport("");
    } finally {
      event.target.value = "";
    }
  }

  return (
    <div className="data-controls" role="group" aria-label="Backup and restore">
      <button type="button" className="data-btn" onClick={onExport}>
        <Download size={14} aria-hidden="true" /> Export
      </button>
      <button
        type="button"
        className="data-btn"
        onClick={() => inputRef.current?.click()}
      >
        <Upload size={14} aria-hidden="true" /> Import
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="application/json,.json"
        className="sr-only"
        aria-label="Import backup JSON file"
        onChange={handleFileChange}
      />
    </div>
  );
}

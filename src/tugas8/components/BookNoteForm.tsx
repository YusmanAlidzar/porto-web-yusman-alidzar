import { useState, type FormEvent } from 'react';

interface BookNoteFormProps {
  initialValue: string;
  onSave: (note: string) => void;
}

const MIN_NOTE_LENGTH = 10;

export function BookNoteForm({ initialValue, onSave }: BookNoteFormProps) {
  const [note, setNote] = useState(initialValue);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedNote = note.trim();
    if (trimmedNote.length < MIN_NOTE_LENGTH) {
      setError(`Catatan harus berisi minimal ${MIN_NOTE_LENGTH} karakter.`);
      setSaved(false);
      return;
    }

    onSave(trimmedNote);
    setNote(trimmedNote);
    setError('');
    setSaved(true);
  }

  return (
    <form className="tugas8-note-form" onSubmit={handleSubmit}>
      <label htmlFor="book-note">Catatan pribadi tentang buku ini</label>
      <textarea
        id="book-note"
        value={note}
        onChange={(event) => {
          setNote(event.target.value);
          setError('');
          setSaved(false);
        }}
        maxLength={500}
        rows={4}
        placeholder="Tulis catatan minimal 10 karakter..."
        aria-describedby={error ? 'book-note-error' : undefined}
        aria-invalid={Boolean(error)}
        required
      />
      <div className="tugas8-note-form-footer">
        <span>{note.length}/500 karakter</span>
        <button type="submit" className="tugas8-button tugas8-button-primary">
          Simpan catatan
        </button>
      </div>
      {error && <p className="tugas8-form-error" id="book-note-error" role="alert">{error}</p>}
      {saved && <p className="tugas8-form-success" role="status">Catatan tersimpan di perangkat ini.</p>}
    </form>
  );
}

import { useState, type FormEvent } from 'react';
import { ActionButton } from './ActionButton';

interface BioSectionProps {
  name: string;
  nim: string;
  bio: string;
  onUpdateBio: (nextBio: string) => void;
}

/**
 * Komponen ringkasan profil mahasiswa dengan fitur edit bio interaktif (useState + conditional rendering).
 */
export function BioSection({ name, nim, bio, onUpdateBio }: BioSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftBio, setDraftBio] = useState(bio);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draftBio.trim()) return;
    onUpdateBio(draftBio.trim());
    setIsEditing(false);
  }

  function handleCancel() {
    setDraftBio(bio);
    setIsEditing(false);
  }

  return (
    <section id="tentang-mahasiswa">
      <h2>Profil Singkat</h2>
      {isEditing ? (
        <form className="task-form" onSubmit={handleSave}>
          <div className="form-field">
            <label htmlFor="bio-textarea">Sunting Deskripsi Profil ({name} - {nim})</label>
            <textarea
              id="bio-textarea"
              rows={3}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <ActionButton type="submit" variant="primary">Simpan Profil</ActionButton>
            <ActionButton type="button" onClick={handleCancel}>Batal</ActionButton>
          </div>
        </form>
      ) : (
        <div>
          <p>{bio}</p>
          <ActionButton onClick={() => { setDraftBio(bio); setIsEditing(true); }}>
            Sunting Bio Profil
          </ActionButton>
        </div>
      )}
    </section>
  );
}

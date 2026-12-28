import { useState } from 'react';

export default function App() {
  const [idea, setIdea] = useState('');

  return (
    <main>
      <h1>Tu changerais quoi à 42 ?</h1>
      <textarea
        aria-label="Ton idée"
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="Les horaires, les clusters, les exams…"
      />
      <p>{idea.length} caractères</p>
      <button type="button" disabled={idea.trim() === ''}>Envoyer</button>
    </main>
  );
}

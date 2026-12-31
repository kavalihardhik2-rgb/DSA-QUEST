import { useState } from 'react';
import { QUESTIONS, WORLDS } from '../content/index.ts';
import type { SaveData } from '../storage/save.ts';

type HomeProps = {
  savedPlayers: SaveData[];
  onStartPlayer: (name: string) => void;
};

export function Home({ savedPlayers, onStartPlayer }: HomeProps) {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartPlayer(name);
  };

  return (
    <main className="screen home-screen">
      <div className="logo-area">
        <div className="logo-title">DSA Quest</div>
        <div className="logo-sub">Data Structures &amp; Algorithms</div>
      </div>

      <p className="tagline">
        Master <span>Arrays, Stacks, Trees, Graphs</span> and more through epic challenges. Level up
        your CS skills!
      </p>

      <form className="player-setup" onSubmit={handleSubmit}>
        <label htmlFor="playerName">Enter your name to begin</label>
        <input
          id="playerName"
          type="text"
          placeholder="e.g. Arjun K."
          maxLength={20}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="btn-primary">
          ⚡ Start Quest
        </button>
      </form>

      <div className="stats-bar">
        <div className="stat-chip">
          🌍 Worlds <span>{WORLDS.length}</span>
        </div>
        <div className="stat-chip">
          📝 Questions <span>{QUESTIONS.length}</span>
        </div>
        <div className="stat-chip">⏱ Timed Challenges</div>
      </div>

      {savedPlayers.length > 0 && (
        <div className="saved-players-area">
          <div className="saved-players-label">📂 Continue Saved Game</div>
          <div className="saved-players-list">
            {savedPlayers.map((p) => (
              <button
                key={p.player.toLowerCase()}
                type="button"
                className="saved-player-btn"
                onClick={() => onStartPlayer(p.player)}
              >
                <span>{p.player}</span>
                <span className="saved-player-meta">
                  Lv.{p.level} · {p.xp} XP
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

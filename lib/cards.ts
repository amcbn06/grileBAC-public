// Progresul la flashcarduri (formule), pe utilizator și materie.
import { cards, type Card } from "./bank";
import { db } from "./db";

export type CardState = Card & { known: boolean | null };

export function cardsWithProgress(userId: number, subject: string): CardState[] {
  const rows = db().prepare("SELECT card_id, known FROM card_progress WHERE user_id = ? AND subject = ?").all(userId, subject) as {
    card_id: string;
    known: number;
  }[];
  const known = new Map(rows.map((r) => [r.card_id, r.known === 1]));
  return cards(subject).map((c) => ({ ...c, known: known.get(c.id) ?? null }));
}

/** false dacă cardul nu există la materia asta. */
export function setCard(userId: number, subject: string, cardId: string, known: boolean): boolean {
  if (!cards(subject).some((c) => c.id === cardId)) return false;
  db()
    .prepare(
      `INSERT INTO card_progress (user_id, subject, card_id, known, seen_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(user_id, subject, card_id) DO UPDATE SET known = excluded.known, seen_at = excluded.seen_at`,
    )
    .run(userId, subject, cardId, known ? 1 : 0, Date.now());
  return true;
}

export function resetCards(userId: number, subject: string) {
  db().prepare("DELETE FROM card_progress WHERE user_id = ? AND subject = ?").run(userId, subject);
}

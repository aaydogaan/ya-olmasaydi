const VOTER_KEY = "yo-voter";

/** Ziyaretçiye özel rastgele kimlik (sadece bu tarayıcıda, aynı oyu tekrar vermeyi önlemek için) */
export function voterId(): string {
  try {
    let id = localStorage.getItem(VOTER_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(VOTER_KEY, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

const VOTED_KEY = "yo-oneri-oylar";

/** Bu tarayıcının oy verdiği öneri kimlikleri */
export function readVotedSuggestions(): Set<number> {
  try {
    return new Set(JSON.parse(localStorage.getItem(VOTED_KEY) || "[]") as number[]);
  } catch {
    return new Set();
  }
}

export function saveVotedSuggestions(ids: Set<number>) {
  try {
    localStorage.setItem(VOTED_KEY, JSON.stringify([...ids].slice(-500)));
  } catch {
    /* gizli sekme */
  }
}

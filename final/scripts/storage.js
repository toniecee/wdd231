const STORAGE_KEY = "scfs_saved_guides";

export function getSavedIds() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function toggleSavedId(id) {
    const current = getSavedIds();
    const exists = current.includes(id);
    const updated = exists
        ? current.filter((item) => item !== id)
        : [...current, id];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
}

export function isSavedId(id) {
    return getSavedIds().includes(id);
}
export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    add(key, val) {
        this.#cache.set(key, { createdAt: Date.now(), val: val });
    }
    ;
    get(key) {
        const entry = this.#cache.get(key);
        return (entry === undefined) ? undefined : entry.val;
    }
    ;
    #reap() {
        const cutoffTime = Date.now() - this.#interval;
        for (const [key, entry] of this.#cache) {
            if (entry.createdAt < cutoffTime) {
                this.#cache.delete(key);
            }
        }
    }
    ;
    #startReapLoop() {
        const newIntervalID = setInterval(() => {
            this.#reap();
        }, this.#interval);
        this.#reapIntervalId = newIntervalID;
    }
    ;
    constructor(interval) {
        this.#interval = interval;
        this.#startReapLoop();
    }
    stopReapLoop() {
        if (this.#reapIntervalId !== undefined) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
    ;
}

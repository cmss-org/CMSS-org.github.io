/**
 * CarboxMol Scientific Society (CMSS) — High-Performance Indexed State Repository
 * Eliminates repeated 300 KB synchronous JSON.parse / JSON.stringify & O(N^2)
 * migration loops by maintaining:
 *  - Single-run memoized in-memory state cache
 *  - O(1) Map indexes (membersById, membersByUsername, membersByEmail, appsById, teachersByUsername, tasksById)
 *  - Microtask-batched localStorage persistence with guaranteed pagehide/beforeunload flush
 *  - Cross-tab storage invalidation & EventBus reactivity
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'wcu_bioinfo_club_data';

  class StateRepository {
    constructor(storageKey = STORAGE_KEY) {
      this._storageKey = storageKey;
      this._cache = null;
      this._dirty = false;
      this._flushTimer = null;
      this._migrator = null;
      this._version = null;

      // O(1) lookup hash indexes
      this.indexes = {
        membersById: new Map(),
        membersByUsername: new Map(),
        membersByEmail: new Map(),
        appsById: new Map(),
        appsByUsername: new Map(),
        teachersById: new Map(),
        teachersByUsername: new Map(),
        tasksById: new Map()
      };

      this._bindLifecycleHooks();
    }

    /**
     * Register the domain hydration/migration function provided by data.js.
     * Ensures migrations execute ONCE per storage epoch instead of on every read.
     * @param {(raw: object|null) => { data: object, changed: boolean }} migratorFn
     * @param {number|string} schemaVersion
     */
    registerMigrator(migratorFn, schemaVersion) {
      this._migrator = migratorFn;
      this._version = schemaVersion;
    }

    /**
     * Return live in-memory club data in O(1) (~0.001ms after initial boot hydration).
     * @returns {object}
     */
    get() {
      if (this._cache) {
        return this._cache;
      }

      let rawParsed = null;
      let needsWrite = false;
      try {
        const stored = global.localStorage.getItem(this._storageKey);
        if (stored) {
          rawParsed = JSON.parse(stored);
        } else {
          needsWrite = true;
        }
      } catch (err) {
        console.warn('[CMSS:StateRepository] Corrupted storage payload; resetting from defaults.', err);
        rawParsed = null;
        needsWrite = true;
      }

      if (typeof this._migrator === 'function') {
        const result = this._migrator(rawParsed);
        this._cache = result.data;
        if (result.changed || needsWrite) {
          this.save(this._cache, { immediate: true, silentBroadcast: true });
        } else {
          this.rebuildIndexes();
        }
      } else {
        this._cache = rawParsed || {};
        this.rebuildIndexes();
      }

      return this._cache;
    }

    /**
     * Commit updated club state with immediate in-memory & index consistency
     * and coalesced storage persistence to eliminate main-thread JSON stringify stalls.
     * @param {object} data
     * @param {{ immediate?: boolean, silentBroadcast?: boolean }} [options]
     */
    save(data, options = {}) {
      if (!data || typeof data !== 'object') return;
      if (this._version !== null) {
        data._dataVersion = this._version;
      }
      this._cache = data;
      this._dirty = true;
      this.rebuildIndexes();

      if (options.immediate) {
        this.flush();
      } else {
        this._scheduleFlush();
      }

      if (!options.silentBroadcast) {
        if (global.CMSS && global.CMSS.bus) {
          global.CMSS.bus.emit('state:saved', { timestamp: Date.now() });
        }
        if (typeof global.SyncEngine !== 'undefined' && typeof global.SyncEngine.broadcast === 'function') {
          global.SyncEngine.broadcast('DATA_SAVED', { timestamp: Date.now() });
        }
      }
    }

    /** Coalesce burst mutations into a single storage serialization pass. */
    _scheduleFlush() {
      if (this._flushTimer !== null) return;
      this._flushTimer = setTimeout(() => {
        this._flushTimer = null;
        this.flush();
      }, 45);
    }

    /** Synchronously persist dirty state to localStorage (safe for unload/pagehide). */
    flush() {
      if (this._flushTimer !== null) {
        clearTimeout(this._flushTimer);
        this._flushTimer = null;
      }
      if (!this._dirty || !this._cache) return;
      try {
        global.localStorage.setItem(this._storageKey, JSON.stringify(this._cache));
        this._dirty = false;
      } catch (err) {
        console.error('[CMSS:StateRepository] localStorage write failed:', err);
      }
    }

    /** Drop in-memory cache so next read re-hydrates from storage. */
    invalidate() {
      this._cache = null;
      this._dirty = false;
      if (this._flushTimer !== null) {
        clearTimeout(this._flushTimer);
        this._flushTimer = null;
      }
    }

    /** Rebuild all O(1) lookup Maps in a single linear pass over collections. */
    rebuildIndexes() {
      const d = this._cache;
      const idx = this.indexes;
      idx.membersById.clear();
      idx.membersByUsername.clear();
      idx.membersByEmail.clear();
      idx.appsById.clear();
      idx.appsByUsername.clear();
      idx.teachersById.clear();
      idx.teachersByUsername.clear();
      idx.tasksById.clear();

      if (!d) return;

      const members = d.members;
      if (Array.isArray(members)) {
        for (let i = 0; i < members.length; i++) {
          const m = members[i];
          if (!m) continue;
          if (m.id) idx.membersById.set(m.id, m);
          if (m.username) idx.membersByUsername.set(String(m.username).toLowerCase(), m);
          if (m.email) idx.membersByEmail.set(String(m.email).toLowerCase(), m);
        }
      }

      const apps = d.applications;
      if (Array.isArray(apps)) {
        for (let i = 0; i < apps.length; i++) {
          const a = apps[i];
          if (!a) continue;
          if (a.id) idx.appsById.set(a.id, a);
          if (a.username) idx.appsByUsername.set(String(a.username).toLowerCase(), a);
        }
      }

      const teachers = d.teachers;
      if (Array.isArray(teachers)) {
        for (let i = 0; i < teachers.length; i++) {
          const t = teachers[i];
          if (!t) continue;
          if (t.id) idx.teachersById.set(t.id, t);
          if (t.username) idx.teachersByUsername.set(String(t.username).toLowerCase(), t);
        }
      }

      const tasks = d.tasks;
      if (Array.isArray(tasks)) {
        for (let i = 0; i < tasks.length; i++) {
          const task = tasks[i];
          if (task && task.id) idx.tasksById.set(task.id, task);
        }
      }
    }

    /** O(1) member lookup by id, username, or email. */
    findMemberById(id) {
      this.get();
      return id ? this.indexes.membersById.get(id) || null : null;
    }

    findMemberByUsername(username) {
      this.get();
      return username ? this.indexes.membersByUsername.get(String(username).toLowerCase()) || null : null;
    }

    findMemberByEmail(email) {
      this.get();
      return email ? this.indexes.membersByEmail.get(String(email).toLowerCase()) || null : null;
    }

    findTeacherByUsername(username) {
      this.get();
      return username ? this.indexes.teachersByUsername.get(String(username).toLowerCase()) || null : null;
    }

    findTaskById(id) {
      this.get();
      return id ? this.indexes.tasksById.get(id) || null : null;
    }

    /** Bind pagehide, beforeunload, and cross-tab storage synchronization. */
    _bindLifecycleHooks() {
      if (typeof global.addEventListener !== 'function') return;

      const flushHandler = () => this.flush();
      global.addEventListener('pagehide', flushHandler);
      global.addEventListener('beforeunload', flushHandler);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.hidden) this.flush();
        });
      }

      global.addEventListener('storage', (e) => {
        if (e.key === this._storageKey) {
          this.invalidate();
          this.get();
          if (global.CMSS && global.CMSS.bus) {
            global.CMSS.bus.emit('state:external-sync', { timestamp: Date.now() });
          }
        }
      });
    }
  }

  global.CMSS = global.CMSS || {};
  global.CMSS.StateRepository = StateRepository;
  global.CMSS.store = global.CMSS.store || new StateRepository(STORAGE_KEY);
})(typeof window !== 'undefined' ? window : globalThis);

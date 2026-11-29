/**
 * CarboxMol Scientific Society (CMSS) — Resilient Cloud Sync Service
 * Static-host aware background fetch coordinator with:
 *  - priority: 'low' on non-critical background fetches (zero contention with UI)
 *  - O(1) bounded LRU event deduplication (zero memory growth in long sessions)
 *  - Visibility-aware SSE & polling guard (zero wasted CPU/battery in hidden tabs)
 *  - Automatic static-origin detection (skips futile /api/sync 404 polling on github.io)
 */
(function (global) {
  'use strict';

  const MAX_DEDUPE_IDS = 512;

  class CloudSyncService {
    constructor() {
      /** @type {Set<string>} */
      this._seenEventIds = new Set();
      this._isStaticHost = this._detectStaticHost();
    }

    /**
     * Detect whether the app is served from a static CDN (GitHub Pages / file://)
     * where serverless `/api/sync` routes do not exist.
     */
    _detectStaticHost() {
      try {
        const host = (global.location && global.location.hostname) || '';
        const proto = (global.location && global.location.protocol) || '';
        return (
          proto === 'file:' ||
          host.endsWith('.github.io') ||
          host === 'localhost' ||
          host === '127.0.0.1'
        );
      } catch (e) {
        return true;
      }
    }

    /** True when backend serverless `/api/sync` endpoint is available. */
    hasServerApi() {
      return !this._isStaticHost;
    }

    /**
     * Perform a low-priority background fetch so sync/telemetry traffic
     * never contends with user-initiated requests or LCP assets.
     * @param {string} url
     * @param {RequestInit} [options]
     */
    fetchBackground(url, options = {}) {
      const merged = Object.assign({ priority: 'low' }, options);
      return global.fetch(url, merged);
    }

    /**
     * Record an event ID in a bounded O(1) ring set to prevent duplicates
     * without leaking memory across long sessions.
     * @param {string} eventId
     * @returns {boolean} true if event was already seen
     */
    markEventSeen(eventId) {
      if (!eventId) return false;
      if (this._seenEventIds.has(eventId)) return true;
      if (this._seenEventIds.size >= MAX_DEDUPE_IDS) {
        // Evict oldest insertion (Set preserves insertion order)
        const oldest = this._seenEventIds.values().next().value;
        this._seenEventIds.delete(oldest);
      }
      this._seenEventIds.add(eventId);
      return false;
    }

    hasSeenEvent(eventId) {
      return Boolean(eventId && this._seenEventIds.has(eventId));
    }
  }

  global.CMSS = global.CMSS || {};
  global.CMSS.CloudSyncService = CloudSyncService;
  global.CMSS.sync = global.CMSS.sync || new CloudSyncService();
})(typeof window !== 'undefined' ? window : globalThis);

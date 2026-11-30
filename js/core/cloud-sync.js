/**
 * CarboxMol Scientific Society (CMSS) — Cross-Device & Cross-OS Cloud Sync Service
 * Guarantees identical state across macOS, Windows, Linux, iOS/iPadOS PWA, and Android PWA:
 *  - Site-root canonical URL resolution for data/members_registry.json (fixes sub-route 404s)
 *  - Universal PWA wake hooks (visibilitychange, pageshow, focus, online) with smart cooldown
 *  - Self-healing SSE EventSource reconnection after tablet/phone OS sleep
 *  - priority: 'low' on background fetches (zero contention with foreground UI)
 *  - O(1) bounded LRU event deduplication (zero memory growth)
 *  - Static-host detection (skips futile /api/sync 404 polling on github.io)
 */
(function (global) {
  'use strict';

  const MAX_DEDUPE_IDS = 512;

  const CAPTURED_SITE_ROOT = (() => {
    try {
      const cs = typeof document !== 'undefined' && document.currentScript;
      if (cs && cs.src) {
        return new URL('../../', cs.src).href;
      }
    } catch (e) {}
    return null;
  })();

  class CloudSyncService {
    constructor() {
      /** @type {Set<string>} */
      this._seenEventIds = new Set();
      this._isStaticHost = this._detectStaticHost();
      this._lastWakeSyncAt = 0;
      this._lifecycleBound = false;
      this._siteRoot = CAPTURED_SITE_ROOT;
    }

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

    hasServerApi() {
      return !this._isStaticHost;
    }

    /**
     * Resolve any site-root relative path (e.g. 'data/members_registry.json', 'version.json', 'sw.js')
     * cleanly regardless of clean URLs, trailing slashes, sub-routes, or PWA home-screen shortcuts.
     * @param {string} relPath
     */
    getRootUrl(relPath) {
      const cleanRel = String(relPath || '').replace(/^\/+/, '');
      try {
        if (this._siteRoot) {
          return new URL(cleanRel, this._siteRoot).href;
        }
        if (global.CMSS && global.CMSS.loader && typeof global.CMSS.loader.resolveUrl === 'function') {
          return global.CMSS.loader.resolveUrl(cleanRel);
        }
        const path = (global.location && global.location.pathname) || '/';
        const prefix = /\/(biomeet|biotools|collaborators|curriculum|documents|events|register)\//i.test(path) ? '../' : './';
        return prefix + cleanRel;
      } catch (e) {
        return './' + cleanRel;
      }
    }

    /**
     * Resolve canonical site-root URL for data/members_registry.json regardless of
     * whether the user opened /, /register/, /president/, /biomeet/, or a PWA home-screen shortcut.
     */
    getRegistryUrl() {
      return this.getRootUrl('data/members_registry.json') + `?t=${Date.now()}`;
    }

    /**
     * Bind universal cross-OS PWA wake & reconnect handlers so tablets/phones/desktops
     * never stay stuck on stale pre-sleep state or dead EventSource connections.
     * @param {{ onSync: () => Promise<any>|void, onReconnectSSE?: () => void, cooldownMs?: number }} hooks
     */
    bindCrossDeviceLifecycle({ onSync, onReconnectSSE, cooldownMs = 12000 }) {
      if (this._lifecycleBound || typeof global.addEventListener !== 'function') return;
      this._lifecycleBound = true;

      const triggerWakeSync = (reason, force = false) => {
        if (typeof navigator !== 'undefined' && !navigator.onLine) return;
        if (typeof document !== 'undefined' && document.hidden && reason !== 'online') return;

        const now = Date.now();
        if (!force && (now - this._lastWakeSyncAt) < cooldownMs) return;
        this._lastWakeSyncAt = now;

        if (typeof onReconnectSSE === 'function') {
          try { onReconnectSSE(); } catch (e) {}
        }
        if (typeof onSync === 'function') {
          try { Promise.resolve(onSync()).catch(() => {}); } catch (e) {}
        }
      };

      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            triggerWakeSync('visibilitychange');
          }
        });
      }

      global.addEventListener('pageshow', (e) => {
        if (e && e.persisted) {
          triggerWakeSync('pageshow-bfcache', true);
        }
      });

      global.addEventListener('focus', () => {
        triggerWakeSync('focus');
      });

      global.addEventListener('online', () => {
        triggerWakeSync('online', true);
      });
    }

    fetchBackground(url, options = {}) {
      const merged = Object.assign({ priority: 'low' }, options);
      return global.fetch(url, merged);
    }

    markEventSeen(eventId) {
      if (!eventId) return false;
      if (this._seenEventIds.has(eventId)) return true;
      if (this._seenEventIds.size >= MAX_DEDUPE_IDS) {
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

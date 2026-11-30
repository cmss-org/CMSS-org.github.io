/**
 * CarboxMol Scientific Society (CMSS) — Resilient Dual-Recipient Email Notification Service
 * Guarantees registration notifications reach BOTH official CMSS leadership inboxes:
 *  - suleyman.hacizade1@gmail.com (Primary via FormSubmit verified hash endpoint)
 *  - suleyman.hacizade.232bioing@wcu.edu.az (CC + automatic failover secondary endpoint)
 *
 * Fixes FormSubmit's HTTP 200 {"success":"false"} silent-drop pitfall by validating
 * JSON success status and automatically failing over between endpoints.
 */
(function (global) {
  'use strict';

  const PRIMARY_ENDPOINT = 'https://formsubmit.co/ajax/0296b5293d134ec168aece23c2c50d3e';
  const PRIMARY_CC = 'suleyman.hacizade.232bioing@wcu.edu.az';

  const SECONDARY_ENDPOINT = 'https://formsubmit.co/ajax/suleyman.hacizade.232bioing@wcu.edu.az';
  const SECONDARY_CC = 'suleyman.hacizade1@gmail.com';

  class EmailNotificationService {
    constructor() {
      this._endpoints = [
        { url: PRIMARY_ENDPOINT, cc: PRIMARY_CC, label: 'gmail-primary' },
        { url: SECONDARY_ENDPOINT, cc: SECONDARY_CC, label: 'wcu-failover' }
      ];
    }

    /**
     * Post payload to a single FormSubmit AJAX endpoint and strictly verify JSON success.
     * @param {string} url
     * @param {object} payload
     * @returns {Promise<{ delivered: boolean, needsActivation: boolean, message: string }>}
     */
    async _postToEndpoint(url, payload) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 9000) : null;

      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload),
          signal: controller ? controller.signal : undefined
        });

        let parsed = null;
        try {
          parsed = await res.json();
        } catch (e) {
          parsed = null;
        }

        const successFlag = parsed && (parsed.success === true || parsed.success === 'true');
        const msg = (parsed && parsed.message) ? String(parsed.message) : `HTTP ${res.status}`;
        const needsActivation = /needs?\s+activation/i.test(msg);

        return {
          delivered: Boolean(res.ok && successFlag),
          needsActivation,
          message: msg
        };
      } catch (err) {
        return {
          delivered: false,
          needsActivation: false,
          message: err && err.message ? err.message : 'Network error'
        };
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    /**
     * Normalize payload to guarantee CarboxMol Scientific Society (CMSS) branding
     * and clean FormSubmit metadata across all registration and offline retry flows.
     * @param {object} basePayload
     * @param {string} ccEmail
     */
    _preparePayload(basePayload, ccEmail) {
      const prepared = Object.assign({}, basePayload);
      prepared['Təşkilat / Platforma'] = prepared['Təşkilat / Platforma'] || 'CarboxMol Scientific Society (CMSS) — https://cmss-org.github.io/';
      prepared._template = prepared._template || 'table';
      prepared._captcha = 'false';
      prepared._cc = ccEmail;
      if (!prepared._subject || /Bioinformatika Klubu/i.test(prepared._subject)) {
        prepared._subject = `CarboxMol Scientific Society (CMSS) — Yeni Qeydiyyat Müraciəti`;
      }
      return prepared;
    }

    /**
     * Deliver registration notification to BOTH leadership emails with automatic failover.
     * @param {object} basePayload
     * @returns {Promise<{ delivered: boolean, channel: string|null, needsActivation: boolean, message: string }>}
     */
    async sendRegistrationNotice(basePayload) {
      if (typeof fetch !== 'function' || (typeof navigator !== 'undefined' && !navigator.onLine)) {
        return { delivered: false, channel: null, needsActivation: false, message: 'Offline' };
      }

      let lastResult = { delivered: false, needsActivation: false, message: 'Unknown error' };

      for (let i = 0; i < this._endpoints.length; i++) {
        const ep = this._endpoints[i];
        const payload = this._preparePayload(basePayload, ep.cc);
        const result = await this._postToEndpoint(ep.url, payload);

        if (result.delivered) {
          return {
            delivered: true,
            channel: ep.label,
            needsActivation: false,
            message: result.message
          };
        }

        lastResult = result;
        console.warn(`[CMSS:EmailNotifier] Endpoint "${ep.label}" did not deliver:`, result.message);
      }

      return {
        delivered: false,
        channel: null,
        needsActivation: lastResult.needsActivation,
        message: lastResult.message
      };
    }
  }

  global.CMSS = global.CMSS || {};
  global.CMSS.EmailNotificationService = EmailNotificationService;
  global.CMSS.email = global.CMSS.email || new EmailNotificationService();
})(typeof window !== 'undefined' ? window : globalThis);

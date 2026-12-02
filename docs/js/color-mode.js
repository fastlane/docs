(function () {
  'use strict';

  var storageKey = 'fastlane-docs-color-mode';
  var preferenceCycle = ['auto', 'light', 'dark'];
  var root = document.documentElement;
  var mediaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  // The most recently requested preference. It can be ahead of the DOM while a
  // crossfade is waiting to apply it.
  var latestPreference = null;

  function isValidPreference(preference) {
    return preferenceCycle.indexOf(preference) !== -1;
  }

  function getPreference() {
    if (latestPreference !== null) {
      return latestPreference;
    }

    var preference = root.getAttribute('data-color-mode-preference');
    return isValidPreference(preference) ? preference : 'auto';
  }

  function nextPreference(preference) {
    return preferenceCycle[(preferenceCycle.indexOf(preference) + 1) % preferenceCycle.length];
  }

  function describePreference(preference) {
    return preference === 'auto' ? 'auto (follows your system)' : preference;
  }

  function resolveColorMode(preference) {
    if (preference !== 'auto') {
      return preference;
    }

    return mediaQuery && mediaQuery.matches ? 'dark' : 'light';
  }

  function applyPreference(preference) {
    var safePreference = isValidPreference(preference) ? preference : 'auto';
    latestPreference = safePreference;
    root.setAttribute('data-color-mode', resolveColorMode(safePreference));
    root.setAttribute('data-color-mode-preference', safePreference);

    var toggle = document.getElementById('color-mode-toggle');
    if (toggle) {
      var label = 'Color mode: ' + describePreference(safePreference) +
        '. Switch to ' + describePreference(nextPreference(safePreference)) + '.';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
    }
  }

  function applyPreferenceWithCrossfade(preference) {
    var colorModeChanges = resolveColorMode(preference) !== root.getAttribute('data-color-mode');

    if (colorModeChanges &&
        typeof document.startViewTransition === 'function' &&
        !(reducedMotionQuery && reducedMotionQuery.matches)) {
      latestPreference = preference;
      var transition = document.startViewTransition(function () {
        // Another click, tab or system change may have superseded this one
        // while the transition was waiting to run.
        if (latestPreference === preference) {
          applyPreference(preference);
        }
      });
      // Starting a new transition skips this one and rejects `ready` with an
      // AbortError. The mode is still applied, so the rejection is expected.
      if (transition && transition.ready) {
        transition.ready.catch(function () {});
      }
      return;
    }

    applyPreference(preference);
  }

  function storePreference(preference) {
    try {
      window.localStorage.setItem(storageKey, preference);
    } catch (error) {
      // The selected mode still applies for this page when storage is blocked.
    }
  }

  function readStoredPreference() {
    try {
      var preference = window.localStorage.getItem(storageKey);
      return isValidPreference(preference) ? preference : null;
    } catch (error) {
      return null;
    }
  }

  function handleSystemColorModeChange() {
    if (getPreference() === 'auto') {
      applyPreference('auto');
    }
  }

  function handleStoredPreferenceChange(event) {
    if (event.key === storageKey) {
      // Use the current stored value, not the event's newValue: a queued event
      // can be older than a choice this tab has made since.
      var storedPreference = readStoredPreference();
      applyPreference(storedPreference !== null ? storedPreference : 'auto');
    }
  }

  function initializeColorModeControl() {
    var toggle = document.getElementById('color-mode-toggle');
    // Another tab may have changed the preference after the head script read it
    // but before the storage listener below was registered, so read it again.
    // Fall back to the head script's value when storage is unavailable.
    var storedPreference = readStoredPreference();
    applyPreference(storedPreference !== null ? storedPreference : getPreference());

    if (toggle) {
      toggle.addEventListener('click', function () {
        var preference = nextPreference(getPreference());
        applyPreferenceWithCrossfade(preference);
        storePreference(preference);
      });
    }

    if (mediaQuery) {
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleSystemColorModeChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(handleSystemColorModeChange);
      }
    }

    window.addEventListener('storage', handleStoredPreferenceChange);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeColorModeControl);
  } else {
    initializeColorModeControl();
  }
}());

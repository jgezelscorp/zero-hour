// Lab simulator engine (R7, R8). Pure browser JS: scripted data only, never touches the network.
// A lab is a reducer: state + actions + a pass rule. Pass state is saved; in-lab state resets on reload.
(function (root) {
  "use strict";

  var PREFIX = "zdd.lab.";
  var SUFFIX = ".passed";
  var labs = [];
  // Holds passes that could not be written to storage, so they last for the visit and are cleared by a reset.
  var sharedMemory = memoryStore();

  function memoryStore() {
    var m = {};
    return {
      get: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
      set: function (k, v) { m[k] = v; },
      remove: function (k) { delete m[k]; },
      keys: function () { return Object.keys(m); }
    };
  }

  function defaultStore() {
    try {
      var ls = root.localStorage;
      var probe = PREFIX + "probe";
      ls.setItem(probe, "1");
      ls.removeItem(probe);
      return {
        get: function (k) { return ls.getItem(k); },
        set: function (k, v) { ls.setItem(k, v); },
        remove: function (k) { ls.removeItem(k); },
        keys: function () {
          var out = [];
          for (var i = 0; i < ls.length; i++) out.push(ls.key(i));
          return out;
        }
      };
    } catch (e) {
      return sharedMemory;
    }
  }

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function prefersReducedMotion() {
    try { return !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; }
  }

  function isPassKey(k) { return k.indexOf(PREFIX) === 0 && k.slice(-SUFFIX.length) === SUFFIX; }

  function safe(fn) { try { return fn(); } catch (e) { return undefined; } }

  // def: { id, initial(): state, actions: { name(state, payload) -> state }, isPassed(state): boolean }
  function createLab(def, opts) {
    opts = opts || {};
    var store = opts.store || defaultStore();
    var schedule = opts.schedule || function (fn, ms) { return setTimeout(fn, ms); };
    var cancel = opts.cancel || function (h) { clearTimeout(h); };
    var key = PREFIX + def.id + SUFFIX;
    var listeners = [];
    var timers = [];
    var run = 0;
    var state = clone(def.initial());
    var log = [];
    var passed = safe(function () { return store.get(key); }) === "1" || sharedMemory.get(key) === "1";

    function emit() {
      listeners.slice().forEach(function (fn) {
        try { fn(api); } catch (e) { if (root.console) root.console.error(e); }
      });
    }

    // Bumping `run` also stops a synchronous (instant) playback that is already underway.
    function stopScript() { run++; timers.forEach(cancel); timers = []; }

    function forgetPass() {
      passed = false;
      safe(function () { store.remove(key); });
      sharedMemory.remove(key);
    }

    var api = {
      id: def.id,
      get state() { return clone(state); },
      get log() { return log.slice(); },
      get passed() { return passed; },
      subscribe: function (fn) {
        listeners.push(fn);
        return function () { listeners = listeners.filter(function (l) { return l !== fn; }); };
      },
      dispatch: function (name, payload) {
        if (!Object.prototype.hasOwnProperty.call(def.actions, name)) throw new Error("Unknown action: " + name);
        var next = def.actions[name](clone(state), payload);
        if (next === undefined) throw new Error('Action "' + name + '" returned no state');
        state = clone(next);
        if (!passed && def.isPassed(state)) {
          passed = true;
          try { store.set(key, "1"); } catch (e) { sharedMemory.set(key, "1"); }
        }
        emit();
      },
      // Plays scripted agent lines one after another. `after` is the delay in ms before each line.
      // Lines appear at once with { instant: true }, or when the user prefers reduced motion.
      play: function (lines, playOpts) {
        playOpts = playOpts || {};
        stopScript();
        var mine = run;
        var instant = playOpts.instant != null ? playOpts.instant : prefersReducedMotion();
        var at = 0;
        lines.forEach(function (line) {
          var push = function () {
            if (mine !== run) return;
            log.push({ agent: line.agent, text: line.text });
            emit();
          };
          if (instant) { push(); return; }
          at += line.after == null ? 600 : line.after;
          timers.push(schedule(push, at));
        });
      },
      // Restores the initial state and clears the transcript. The saved pass stays unless forget is true.
      reset: function (forget) {
        stopScript();
        state = clone(def.initial());
        log = [];
        if (forget) forgetPass();
        emit();
      },
      forgetPass: function () { forgetPass(); emit(); }
    };
    labs.push(api);
    return api;
  }

  // Forgets every saved lab pass: live labs, passes kept in memory, and any stored from an earlier page load.
  function clearAllPasses() {
    labs.forEach(function (l) { l.forgetPass(); });
    sharedMemory.keys().filter(isPassKey).forEach(function (k) { sharedMemory.remove(k); });
    var store = defaultStore();
    safe(function () { store.keys().filter(isPassKey).forEach(function (k) { store.remove(k); }); });
  }

  // Whether a lab was passed, from storage or from a pass kept in memory this visit. Works without creating the lab.
  function isPassed(id) {
    var key = PREFIX + id + SUFFIX;
    var store = defaultStore();
    return safe(function () { return store.get(key); }) === "1" || sharedMemory.get(key) === "1" || labs.some(function (l) { return l.id === id && l.passed; });
  }

  root.ZDSim = { isPassed: isPassed, createLab: createLab, clearAllPasses: clearAllPasses, memoryStore: memoryStore };
})(typeof window !== "undefined" ? window : globalThis);

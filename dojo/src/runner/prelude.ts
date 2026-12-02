/**
 * Runs inside every preview before your code. It counts the APIs checks care
 * about and forwards console output and errors to the app's console panel.
 * It wraps APIs without changing how they behave.
 */
export const PRELUDE = String.raw`(function () {
  var d = window.__dojo = { raf: 0, animate: 0, viewTransitions: 0, observers: 0, contexts: {}, shadersCompiled: 0, shaderErrors: [], uniformCalls: 0, textures: 0, errors: [] };
  function send(level, args) {
    try {
      var text = Array.prototype.map.call(args, function (a) {
        if (typeof a === 'string') return a;
        if (a instanceof Error) return a.name + ': ' + a.message;
        try { return JSON.stringify(a); } catch (e) { return String(a); }
      }).join(' ');
      parent.postMessage({ __dojo: true, level: level, text: text.slice(0, 2000) }, '*');
    } catch (e) {}
  }
  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    var original = console[level];
    console[level] = function () { send(level, arguments); return original.apply(console, arguments); };
  });
  window.addEventListener('error', function (e) {
    var msg = e.message || 'Error';
    if (e.lineno) msg += ' (line ' + e.lineno + ')';
    d.errors.push(msg);
    send('error', [msg]);
  });
  window.addEventListener('unhandledrejection', function (e) {
    var msg = 'Unhandled promise rejection: ' + (e.reason && e.reason.message || e.reason);
    d.errors.push(msg);
    send('error', [msg]);
  });
  var raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = function (cb) { d.raf++; return raf(cb); };
  var animate = Element.prototype.animate;
  Element.prototype.animate = function () { d.animate++; return animate.apply(this, arguments); };
  if (document.startViewTransition) {
    var svt = document.startViewTransition;
    document.startViewTransition = function () { d.viewTransitions++; return svt.apply(document, arguments); };
  }
  if (window.IntersectionObserver) {
    var IO = window.IntersectionObserver;
    window.IntersectionObserver = function (cb, opts) { d.observers++; return new IO(cb, opts); };
    window.IntersectionObserver.prototype = IO.prototype;
  }
  var getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type) {
    var ctx = getContext.apply(this, arguments);
    if (ctx) d.contexts[type] = (d.contexts[type] || 0) + 1;
    return ctx;
  };
  [window.WebGLRenderingContext, window.WebGL2RenderingContext].forEach(function (GL) {
    if (!GL) return;
    var p = GL.prototype;
    var compile = p.compileShader;
    p.compileShader = function (shader) {
      compile.call(this, shader);
      if (this.getShaderParameter(shader, this.COMPILE_STATUS)) d.shadersCompiled++;
      else {
        var log = this.getShaderInfoLog(shader) || 'Shader failed to compile';
        d.shaderErrors.push(log);
        send('error', ['Shader error: ' + log]);
      }
    };
    var tex = p.texImage2D;
    p.texImage2D = function () { d.textures++; return tex.apply(this, arguments); };
    Object.getOwnPropertyNames(p).forEach(function (name) {
      if (!/^uniform(1|2|3|4|Matrix)/.test(name)) return;
      var fn = p[name];
      p[name] = function () { d.uniformCalls++; return fn.apply(this, arguments); };
    });
  });
})();`

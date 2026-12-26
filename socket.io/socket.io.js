// sos-qna-editor — served at /socket.io/socket.io.js. There is no server to talk to (presence, chat,
// live notices), so io() returns a socket that never connects and ignores every call.
(function () {
  window.io = function createEmergencySocketStandIn() {
    var self = { connected: false, disconnected: true, id: '' };
    var chain = function () { return self; };
    ['on', 'once', 'off', 'emit', 'connect', 'disconnect', 'close', 'open', 'removeAllListeners', 'onAny', 'offAny']
      .forEach(function (k) { self[k] = chain; });
    self.io = { on: chain, off: chain, opts: {}, engine: { on: chain } };
    return self;
  };
})();

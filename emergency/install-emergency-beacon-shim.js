// sos-qna-editor — navigator.sendBeacon() posts activity / usage to '/api/…'. A static site cannot take
// a POST (the host answers an error), so beacons to '/api/' are dropped here and reported as sent.
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.installBeaconShim = function installEmergencyBeaconShim() {
    if (em.beaconShimInstalled || !navigator.sendBeacon) return;
    var realBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      var target = em.getApiTarget(url, 'POST');
      if (target.type === 'offline' || target.type === 'upload') return true;
      if (target.type === 'rebase') return realBeacon(target.url, data);
      return realBeacon(url, data);
    };
    em.beaconShimInstalled = true;
  };
  em.installBeaconShim();
})();

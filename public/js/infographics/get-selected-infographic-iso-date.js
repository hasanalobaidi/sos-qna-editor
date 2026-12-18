// v3.09.78 — Helper to extract the currently selected date in YYYY-MM-DD ISO format from the editor state or date controls.
// One function per file (QNA rule).

function getSelectedInfographicIsoDate() {
  if (typeof window === 'undefined') return new Date().toISOString().slice(0, 10);

  // 1. Check if an explicit date is picked in state (e.g. from dateInput or calendar)
  if (window.state && window.state.pickedDate && /^\d{4}-\d{2}-\d{2}$/.test(window.state.pickedDate)) {
    return window.state.pickedDate;
  }

  // 2. Check DOM date input value
  if (typeof document !== 'undefined') {
    var dateInput = document.getElementById('dateInput');
    if (dateInput && dateInput.value && /^\d{4}-\d{2}-\d{2}$/.test(dateInput.value)) {
      return dateInput.value;
    }
  }

  // 3. Compute from dateOffset
  var offset = (window.state && typeof window.state.dateOffset === 'number') ? window.state.dateOffset : 0;
  var d = new Date();
  if (typeof window.dateFromOffset === 'function') {
    var offsetDate = window.dateFromOffset(offset);
    if (offsetDate instanceof Date && !isNaN(offsetDate.getTime())) {
      d = offsetDate;
    }
  } else {
    d.setDate(d.getDate() + offset);
  }

  var yyyy = d.getFullYear();
  var mm = String(d.getMonth() + 1).padStart(2, '0');
  var dd = String(d.getDate()).padStart(2, '0');
  return yyyy + '-' + mm + '-' + dd;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getSelectedInfographicIsoDate = getSelectedInfographicIsoDate;
  window.getSelectedInfographicIsoDate = getSelectedInfographicIsoDate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getSelectedInfographicIsoDate;
}

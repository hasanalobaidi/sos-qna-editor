window.QNA = window.QNA || {};
window.QNA.getTemplateOpenDataConfig = function getTemplateOpenDataConfig(id) {
  const kinds = {
    'infographic-currencies-daily':'currency', 'infographic-currency-rates':'currency', 'infographic-daily-currency':'currency',
    'infographic-metals-daily':'metal', 'infographic-metal-prices':'metal',
    'infographic-qse-index':'opening', 'infographic-stock-opening':'opening',
    'infographic-qse-closing':'closing', 'infographic-stock-closing':'closing',
    'infographic-fuel-monthly':'fuel' // v3.14.88: opening «أسعار الوقود» (الشهري) pulls the latest QNA announcement
  };
  const configs = {
    currency:{button:'qna-currency-rates-qna-btn', field:/^(buy|sell)\d+$/},
    metal:{button:'qna-metal-prices-qna-btn', field:/^(buy|sell)\d+$/},
    opening:{button:'qna-stock-opening-qna-btn', field:/^index$/},
    closing:{button:'qna-stock-closing-qna-btn', field:/^index$/},
    fuel:{button:'qna-fuel-prices-qna-btn', field:/^(price91|price95|priceDiesel)$/}
  };
  return configs[kinds[id]] || null;
};

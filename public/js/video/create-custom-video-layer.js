(function (root) {
  function createCustomVideoLayer(kind, projectWidth, projectHeight, totalDuration, index) {
    const w = Number(projectWidth) || 1080;
    const h = Number(projectHeight) || 1350;
    const dur = Math.max(2, Number(totalDuration) || 12.36);
    const idx = Number(index) || 1;
    const type = String(kind || 'text').toLowerCase();
    const id = `${type}_${Date.now().toString(36)}_${idx}`;

    if (type === 'pill') {
      return {
        id,
        kind: 'pill',
        label: `كبسولة / شريط ${idx}`,
        text: 'عنوان فرعي أو شريط إخباري',
        x: Math.round((w - 520) / 2),
        y: Math.round(h * 0.62),
        width: 520,
        height: 82,
        fontSize: 40,
        fontWeight: 700,
        color: '#FFFFFF',
        textBgEnabled: true,
        bgColor: '#8A1538',
        bgOpacity: 0.95,
        padX: 24,
        padY: 10,
        borderColor: '#FFFFFF',
        borderWidth: 0,
        borderRadius: 20,
        backdropBlur: 0,
        align: 'center',
        direction: 'rtl',
        start: 0.5,
        end: Number((dur - 0.3).toFixed(2)),
        inEffect: 'slide-up-clip',
        inDuration: 0.5,
        outEffect: 'fade-out',
        outDuration: 0.5,
        opacity: 1,
        visible: true
      };
    }

    if (type === 'rect') {
      return {
        id,
        kind: 'rect',
        label: `مستطيل / بطاقة ${idx}`,
        text: '',
        x: Math.round((w - 860) / 2),
        y: Math.round(h * 0.68),
        width: 860,
        height: 220,
        fontSize: 38,
        fontWeight: 700,
        color: '#1D1D1B',
        textBgEnabled: true,
        bgColor: '#FFFFFF',
        bgOpacity: 0.65,
        padX: 26,
        padY: 16,
        borderColor: '#8A1538',
        borderWidth: 2,
        borderRadius: 18,
        backdropBlur: 8,
        align: 'center',
        direction: 'rtl',
        start: 0.3,
        end: Number((dur - 0.3).toFixed(2)),
        inEffect: 'slide-down-clip',
        inDuration: 0.55,
        outEffect: 'fade-out',
        outDuration: 0.5,
        opacity: 1,
        visible: true
      };
    }

    if (type === 'circle') {
      return {
        id,
        kind: 'circle',
        label: `دائرة / شارة ${idx}`,
        text: 'قنا',
        x: Math.round((w - 150) / 2),
        y: Math.round(h * 0.45),
        width: 150,
        height: 150,
        fontSize: 42,
        fontWeight: 800,
        color: '#FFFFFF',
        textBgEnabled: true,
        bgColor: '#8A1538',
        bgOpacity: 0.95,
        padX: 12,
        padY: 12,
        borderColor: '#FFFFFF',
        borderWidth: 3,
        borderRadius: 999,
        backdropBlur: 0,
        align: 'center',
        direction: 'rtl',
        start: 0.4,
        end: Number((dur - 0.3).toFixed(2)),
        inEffect: 'scale-pop',
        inDuration: 0.5,
        outEffect: 'scale-out',
        outDuration: 0.45,
        opacity: 1,
        visible: true
      };
    }

    if (type === 'line') {
      return {
        id,
        kind: 'line',
        label: `خط فاصل ${idx}`,
        text: '',
        x: Math.round((w - 680) / 2),
        y: Math.round(h * 0.55),
        width: 680,
        height: 6,
        fontSize: 20,
        fontWeight: 700,
        color: '#8A1538',
        textBgEnabled: true,
        bgColor: '#8A1538',
        bgOpacity: 1,
        padX: 0,
        padY: 0,
        borderColor: '#8A1538',
        borderWidth: 0,
        borderRadius: 6,
        backdropBlur: 0,
        align: 'center',
        direction: 'rtl',
        start: 0.4,
        end: Number((dur - 0.3).toFixed(2)),
        inEffect: 'fade',
        inDuration: 0.45,
        outEffect: 'fade-out',
        outDuration: 0.45,
        opacity: 1,
        visible: true
      };
    }

    if (type === 'qna-logo') {
      return {
        id,
        kind: 'qna-logo',
        label: `شعار قنا الرسمي ${idx}`,
        variant: 'anabi',
        text: '',
        x: Math.round((w - 242) / 2),
        y: 58,
        width: 242,
        height: 242,
        fontSize: 32,
        fontWeight: 700,
        color: '#8A1538',
        textBgEnabled: false,
        bgColor: '#000000',
        bgOpacity: 0,
        padX: 0,
        padY: 0,
        borderColor: '#8A1538',
        borderWidth: 0,
        borderRadius: 0,
        backdropBlur: 0,
        align: 'center',
        direction: 'rtl',
        start: 0,
        end: dur,
        inEffect: 'fade',
        inDuration: 0.5,
        outEffect: 'none',
        outDuration: 0.4,
        opacity: 1,
        visible: true
      };
    }

    if (type === 'qna-footer') {
      return {
        id,
        kind: 'qna-footer',
        label: `فوتر قنا نوفمبر 2026 ${idx}`,
        variant: 'white',
        text: '',
        x: Math.round((w - 550) / 2),
        y: h - 68,
        width: 550,
        height: 24,
        fontSize: 24,
        fontWeight: 700,
        color: '#FFFFFF',
        textBgEnabled: false,
        bgColor: '#8A1538',
        bgOpacity: 0,
        padX: 0,
        padY: 0,
        borderColor: '#FFFFFF',
        borderWidth: 0,
        borderRadius: 0,
        backdropBlur: 0,
        align: 'center',
        direction: 'rtl',
        start: 0,
        end: dur,
        inEffect: 'fade',
        inDuration: 0.5,
        outEffect: 'none',
        outDuration: 0.4,
        opacity: 1,
        visible: true
      };
    }

    return {
      id,
      kind: 'text',
      label: `نص ${idx}`,
      text: 'اكتب النص الرئيسي هنا',
      x: Math.round((w - 880) / 2),
      y: Math.round(h * 0.34),
      width: 880,
      height: 110,
      fontSize: 64,
      fontWeight: 800,
      color: '#FFFFFF',
      textBgEnabled: false,
      bgColor: '#8A1538',
      bgOpacity: 0,
      padX: 24,
      padY: 14,
      borderColor: '#FFFFFF',
      borderWidth: 0,
      borderRadius: 16,
      backdropBlur: 0,
      align: 'center',
      direction: 'rtl',
      start: 0.3,
      end: Number((dur - 0.3).toFixed(2)),
      inEffect: 'slide-down-clip',
      inDuration: 0.7,
      outEffect: 'fade-out',
      outDuration: 0.5,
      opacity: 1,
      visible: true
    };
  }

  root.QNA = root.QNA || {};
  root.QNA.createCustomVideoLayer = createCustomVideoLayer;
  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.createCustomVideoLayer = createCustomVideoLayer;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = createCustomVideoLayer;
  }
})(typeof window !== 'undefined' ? window : globalThis);

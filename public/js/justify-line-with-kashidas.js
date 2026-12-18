function justifyLineWithKashidas(ctx, line, maxWidth) {
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return line;
  }

  const dualJoining = "بتحثجخسشصضطظعغفقكلمنهيئـ";
  const rightConnecting = "اأإآبتحثجخدذرزسشصضطظعغفقكلمنهوىيئؤةـ";

  const wordsData = words.map(word => {
    const validIndices = [];
    for (let i = 0; i < word.length - 1; i++) {
      if (dualJoining.includes(word[i]) && rightConnecting.includes(word[i+1])) {
        // Skip Lam-Alef ligatures
        if (word[i] === 'ل' && (word[i+1] === 'ا' || word[i+1] === 'أ' || word[i+1] === 'إ' || word[i+1] === 'آ')) {
          continue;
        }
        validIndices.push(i);
      }
    }
    return {
      original: word,
      kashidas: Array(word.length - 1).fill(0),
      validIndices: validIndices
    };
  });

  const rebuildWord = (wData) => {
    let result = '';
    for (let i = 0; i < wData.original.length; i++) {
      result += wData.original[i];
      if (i < wData.kashidas.length && wData.kashidas[i] > 0) {
        result += 'ـ'.repeat(wData.kashidas[i]);
      }
    }
    return result;
  };

  const measureLine = (wDataList) => {
    return ctx.measureText(wDataList.map(rebuildWord).join(' ')).width;
  };

  const slots = [];
  wordsData.forEach((wData, wordIdx) => {
    wData.validIndices.forEach(charIdx => {
      slots.push({ wordIdx, charIdx });
    });
  });

  if (slots.length === 0) {
    return line;
  }

  let currentSlotIdx = 0;
  let iterations = 0;
  const maxIterations = 150;
  const maxKashidasPerSlot = 4;
  let lastAddedSlot = null;

  while (iterations < maxIterations) {
    const currentWidth = measureLine(wordsData);
    if (currentWidth >= maxWidth) {
      break;
    }

    let slotFound = false;
    for (let k = 0; k < slots.length; k++) {
      const slotIdx = (currentSlotIdx + k) % slots.length;
      const slot = slots[slotIdx];
      const wData = wordsData[slot.wordIdx];
      if (wData.kashidas[slot.charIdx] < maxKashidasPerSlot) {
        wData.kashidas[slot.charIdx]++;
        lastAddedSlot = slot;
        currentSlotIdx = (slotIdx + 1) % slots.length;
        slotFound = true;
        break;
      }
    }

    if (!slotFound) break;
    iterations++;
  }

  // Strictly never exceed maxWidth to prevent browser line wrapping
  const finalWidth = measureLine(wordsData);
  if (finalWidth > maxWidth && lastAddedSlot) {
    const wData = wordsData[lastAddedSlot.wordIdx];
    wData.kashidas[lastAddedSlot.charIdx]--;
  }

  return wordsData.map(rebuildWord).join(' ');
}

if (typeof window !== 'undefined') {
  window.justifyLineWithKashidas = justifyLineWithKashidas;
}

export async function readyPrayer() {
  await document.fonts.ready;
  for (const image of document.images) if (!image.complete) await image.decode().catch(() => {});
}


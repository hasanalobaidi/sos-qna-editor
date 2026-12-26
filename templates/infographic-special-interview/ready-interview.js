export async function readyInterview() {
  await document.fonts.ready;
  for (const image of document.images) {
    if (!image.complete) await image.decode().catch(() => {});
  }
}


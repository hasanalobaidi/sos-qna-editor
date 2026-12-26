// Shrinks a converted template's flattened background into the tile the picker shows.
//
// The picker is a wall of pictures: an editor chooses a template by recognising it, not by
// reading its name. Built-in templates have hand-made files under /images/template-previews/,
// and a generated template that waited for someone to add one would sit in the gallery as a
// blank card — the sort of missing step nobody notices until an editor asks why the new
// template "isn't there".
//
// Made here rather than on the server because the browser already HOLDS the finished PNG, and
// the alternative is a native image library (sharp) added to a Docker image for one resize.
//
// 360px wide is the tile at 2x on a retina screen. Height follows the real aspect ratio instead
// of a fixed box: a 9:16 template and a 4:5 one must both come out undistorted.
export async function buildTemplateThumbnail(backgroundBlob, width = 360) {
  const bitmap = await createImageBitmap(backgroundBlob);
  const height = Math.max(1, Math.round((bitmap.height / bitmap.width) * width));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  // Downscaling a 1080px background to 360 without this reads as a sharpened, aliased mess on
  // exactly the fine type the tile is meant to show.
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('Thumbnail could not be encoded.'));
    }, 'image/png');
  });
}

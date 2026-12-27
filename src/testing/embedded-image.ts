/** Size and type of a picture embedded in a content file, read from its own header. */
export interface EmbeddedImage {
  type: 'png' | 'jpeg';
  width: number;
  height: number;
  bytes: number;
}

const readJpegSize = (data: Buffer): { width: number; height: number } | null => {
  let offset = 2;
  while (offset + 9 < data.length && data[offset] === 0xff) {
    const marker = data[offset + 1];
    const isFrameHeader = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrameHeader) {
      return { height: data.readUInt16BE(offset + 5), width: data.readUInt16BE(offset + 7) };
    }
    offset += 2 + data.readUInt16BE(offset + 2);
  }
  return null;
};

/** Returns null when the text is not a complete PNG or JPEG. */
export const readEmbeddedImage = (base64: string): EmbeddedImage | null => {
  const data = Buffer.from(base64, 'base64');
  const bytes = data.length;
  if (bytes > 32 && data.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') {
    return data.includes('IEND') ? { type: 'png', width: data.readUInt32BE(16), height: data.readUInt32BE(20), bytes } : null;
  }
  if (bytes > 4 && data[0] === 0xff && data[1] === 0xd8 && data.includes(Buffer.from([0xff, 0xd9]))) {
    const size = readJpegSize(data);
    return size && { type: 'jpeg', ...size, bytes };
  }
  return null;
};

import { MediaFileType } from '../common/enums/media-file-type.enum';

export interface FileKind {
  type: MediaFileType;
  mime: string;
  ext: string;
}

const kind = (type: MediaFileType, mime: string, ext: string): FileKind => ({
  type,
  mime,
  ext,
});

/**
 * Reads the first bytes of the file. The name and MIME type sent by the browser
 * can be faked, so they are not trusted. SVG and HTML are refused on purpose,
 * because they can carry scripts.
 */
export function detectFileKind(
  data: Buffer,
  filename: string,
): FileKind | null {
  const ascii = (start: number, end: number) =>
    data.subarray(start, end).toString('latin1');
  const hex = data.subarray(0, 8).toString('hex');
  const ext = filename.split('.').pop()?.toLowerCase();

  if (hex.startsWith('ffd8ff'))
    return kind(MediaFileType.IMAGE, 'image/jpeg', 'jpg');
  if (hex === '89504e470d0a1a0a')
    return kind(MediaFileType.IMAGE, 'image/png', 'png');
  if (/^GIF8[79]a/.test(ascii(0, 6)))
    return kind(MediaFileType.IMAGE, 'image/gif', 'gif');
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP')
    return kind(MediaFileType.IMAGE, 'image/webp', 'webp');
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WAVE')
    return kind(MediaFileType.AUDIO, 'audio/wav', 'wav');
  if (ascii(0, 5) === '%PDF-')
    return kind(MediaFileType.DOCUMENT, 'application/pdf', 'pdf');
  if (hex.startsWith('504b0304') && ext === 'docx')
    return kind(
      MediaFileType.DOCUMENT,
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'docx',
    );
  if (hex === 'd0cf11e0a1b11ae1' && ext === 'doc')
    return kind(MediaFileType.DOCUMENT, 'application/msword', 'doc');
  if (ascii(4, 8) === 'ftyp') {
    return ascii(8, 11) === 'M4A'
      ? kind(MediaFileType.AUDIO, 'audio/mp4', 'm4a')
      : kind(MediaFileType.VIDEO, 'video/mp4', 'mp4');
  }
  if (hex.startsWith('1a45dfa3') && ext === 'webm')
    return kind(MediaFileType.VIDEO, 'video/webm', 'webm');
  if (ascii(0, 3) === 'ID3' || /^fff[23ab]/.test(hex))
    return kind(MediaFileType.AUDIO, 'audio/mpeg', 'mp3');
  if (ascii(0, 4) === 'OggS')
    return kind(MediaFileType.AUDIO, 'audio/ogg', 'ogg');
  return null;
}

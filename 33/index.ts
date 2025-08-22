enum TypesOfMedia {
  'VIDEO' = 'video',
  'AUDIO' = 'audio',
}

enum FormatsOfMedia {
  'MP4' = '.mp4',
  'MOV' = '.mov',
  'MKV' = '.mkv',
  'FLV' = '.flv',
  'WEBM' = '.webM',
}

interface Media {
  name: string;
  type: TypesOfMedia;
  format: FormatsOfMedia;
  subtitles?: string;
  marks?: unknown;
}

function playMedia(
  { name, type, format, subtitles, marks }: Media = {
    name: 'example',
    type: TypesOfMedia.AUDIO,
    format: FormatsOfMedia.FLV,
  }
): string {
  let marksLog = 'Unsupported type of marks';

  if (Array.isArray(marks)) {
    marksLog = marks.join(' ');
  } else if (typeof marks === 'string') {
    marksLog = marks;
  }

  console.log(`Media ${name}${format} is ${type}
    Marks: ${marksLog}
    Subtitles: ${subtitles ?? 'none'}`);

  return 'Media started';
}

console.log(
  playMedia({
    name: 'WoW',
    type: TypesOfMedia.VIDEO,
    format: FormatsOfMedia.MKV,
    subtitles: 'hmhmhm hmhmhm doh',
    marks: ['4:30', '5:40'],
  })
);

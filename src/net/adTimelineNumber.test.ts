import { expect, it } from 'vitest';
import { parseMedia, Timeline } from './adPlaylist';

const seg = (n: number) => `#EXTINF:2.000,live\nhttps://s.test/${n}.ts`;
const head = (seq: number) => `#EXTM3U\n#EXT-X-TARGETDURATION:6\n#EXT-X-MEDIA-SEQUENCE:${seq}`;

it('a segment keeps its number when LIVE-SEQUENCE vanishes', () => {
  const tl = new Timeline();
  const emit = (text: string) => { const p = parseMedia(text); return tl.emit(p, p.entries, 'https://s.test/'); };
  // MEDIA-SEQUENCE one ahead of LIVE-SEQUENCE, as captured
  expect(emit([head(101), '#EXT-X-TWITCH-LIVE-SEQUENCE:100', seg(1), seg(2)].join('\n'))?.lastSn).toBe(101);
  expect(emit([head(101), seg(1), seg(2), seg(3)].join('\n'))).toMatchObject({ firstSn: 100, lastSn: 102 });
});

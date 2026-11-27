
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import QRPage from '@/models/QRPage';
import { isAdmin } from '@/lib/auth';
import { normalizeYouTubeUrl } from '@/lib/youtube';

function parseCSV(text) {
  if (typeof text !== 'string' || !text.trim()) {
    return [];
  }

  const lines = text
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter(line => line.trim());

  if (lines.length === 0) return [];

  const split = (s = '') => {
    let a = [];
    let v = '';
    let q = false;

    for (let i = 0; i < s.length; i++) {
      const c = s[i];

      if (c === '"' && s[i + 1] === '"' && q) {
        v += '"';
        i++;
      } else if (c === '"') {
        q = !q;
      } else if (c === ',' && !q) {
        a.push(v.trim());
        v = '';
      } else {
        v += c;
      }
    }

    a.push(v.trim());
    return a;
  };

  const headerLine = lines.shift();

  if (!headerLine) return [];

  const headers = split(headerLine).map(x =>
    x.toLowerCase().replace(/\s+/g, '')
  );

  return lines.map(line => {
    const vals = split(line);

    return Object.fromEntries(
      headers.map((key, i) => [key, vals[i] ?? ''])
    );
  });
}

export async function POST(req) {
  try {
    if (!await isAdmin()) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { csv } = await req.json();

    if (typeof csv !== 'string' || csv.length > 5_000_000) {
      return NextResponse.json(
        { error: 'CSV missing or too large (max 5 MB)' },
        { status: 400 }
      );
    }

    const rows = parseCSV(csv);

    if (!rows.length) {
      return NextResponse.json(
        { error: 'CSV is empty or contains no data rows' },
        { status: 400 }
      );
    }

    await connectDB();

    let success = 0;
    const errors = [];

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];

      const book = (r.bookslug || r.book || '')
        .toLowerCase()
        .trim();

      const page = (r.pageslug || r.page || r.urlslug || '')
        .toLowerCase()
        .trim();

      const topic = r.topic || r.title || '';

      const pageNumber = Number(r.pagenumber || r.number) || null;

      const raw = r.videourl || r.video || '';

      const video = normalizeYouTubeUrl(raw);

      if (!book || !page) {
        errors.push({
          line: i + 2,
          error: 'bookSlug and pageSlug/page required'
        });
        continue;
      }

      if (raw && video === null) {
        errors.push({
          line: i + 2,
          error: 'Invalid YouTube URL'
        });
        continue;
      }

      try {
        await QRPage.findOneAndUpdate(
          { bookSlug: book, pageSlug: page },
          {
            bookSlug: book,
            pageSlug: page,
            pageNumber,
            topic,
            videoUrl: video || '',
            active: !['false', '0', 'no'].includes(
              (r.active || 'true').toLowerCase()
            )
          },
          { upsert: true }
        );

        success++;
      } catch (e) {
        errors.push({
          line: i + 2,
          error: e.message
        });
      }
    }

    return NextResponse.json({
      imported: success,
      errors
    });

  } catch (error) {
    console.error('Import API error:', error);

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

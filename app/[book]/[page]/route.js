import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import QRPage from '@/models/QRPage';

// Always run on every scan (never cache), so a newly added video works immediately.
export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  const comingSoon = () =>
    NextResponse.redirect(new URL('/video-coming-soon', request.url), 307);

  try {
    const { book, page } = await params;
    await connectDB();

    const record = await QRPage.findOne({
      bookSlug: String(book).toLowerCase(),
      pageSlug: String(page).toLowerCase(),
      active: true,
    }).lean();

    if (!record || !record.videoUrl) return comingSoon();

    // Safety: only ever redirect to YouTube.
    let target;
    try {
      target = new URL(record.videoUrl);
    } catch {
      return comingSoon();
    }
    if (!['www.youtube.com', 'youtube.com', 'youtu.be'].includes(target.hostname)) {
      return comingSoon();
    }

    // Count the scan atomically; do not make the visitor wait for it.
    QRPage.updateOne({ _id: record._id }, { $inc: { scanCount: 1 } }).catch(() => {});

    return NextResponse.redirect(target.toString(), 307);
  } catch (err) {
    console.error('QR redirect error:', err);
    return comingSoon(); // visitor never sees a raw error page
  }
}
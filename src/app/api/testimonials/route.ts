import { NextRequest, NextResponse } from 'next/server';
import { connection } from 'next/server';
import { getDbPool, initializeDatabase } from '@/lib/db';
import { TESTIMONIALS } from '@/lib/data';
import { RowDataPacket, ResultSetHeader } from 'mysql2/promise';

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
  Pragma: 'no-cache',
  Expires: '0',
};

export async function GET() {
  await connection();
  try {
    await initializeDatabase();
    const db = getDbPool();
    const [rows] = await db.query<RowDataPacket[]>(
      'SELECT id, author, role, company, city, quote, rating, videoUrl, avatarUrl, projectUrl, createdAt FROM testimonials ORDER BY id DESC'
    );
    if (Array.isArray(rows) && rows.length > 0) {
      return NextResponse.json(
        { success: true, count: rows.length, testimonials: rows },
        { headers: NO_CACHE_HEADERS }
      );
    }
  } catch (err) {
    console.warn('Could not query testimonials from MySQL, using fallback:', err);
  }

  return NextResponse.json(
    { success: true, count: TESTIMONIALS.length, testimonials: TESTIMONIALS },
    { headers: NO_CACHE_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  try {
    await initializeDatabase();
    const body = await request.json();
    const { author, role, company, city, quote, rating = 5, videoUrl, avatarUrl, projectUrl } = body;

    if (!author || !company || !quote) {
      return NextResponse.json(
        { success: false, message: 'Client Name, Company/Business, and Review Quote are required.' },
        { status: 400 }
      );
    }

    const db = getDbPool();
    const [result] = await db.execute<ResultSetHeader>(
      `INSERT INTO testimonials (author, role, company, city, quote, rating, videoUrl, avatarUrl, projectUrl)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        author.trim(),
        (role || 'Business Owner').trim(),
        company.trim(),
        city ? city.trim() : null,
        quote.trim(),
        Math.min(5, Math.max(1, Number(rating) || 5)),
        videoUrl ? videoUrl.trim() : null,
        avatarUrl ? avatarUrl.trim() : null,
        projectUrl ? projectUrl.trim() : null,
      ]
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Client Review added successfully!',
        testimonial: {
          id: result.insertId,
          author,
          role: role || 'Business Owner',
          company,
          city,
          quote,
          rating: Number(rating) || 5,
          videoUrl,
          avatarUrl,
          projectUrl,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating testimonial:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to save client review.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    await initializeDatabase();
    const body = await request.json();
    const { id, author, role, company, city, quote, rating = 5, videoUrl, avatarUrl, projectUrl } = body;

    if (!id || !author || !company || !quote) {
      return NextResponse.json(
        { success: false, message: 'ID, Client Name, Business Name, and Review Quote are required.' },
        { status: 400 }
      );
    }

    const db = getDbPool();
    await db.execute<ResultSetHeader>(
      `UPDATE testimonials SET
       author = ?, role = ?, company = ?, city = ?, quote = ?, rating = ?, videoUrl = ?, avatarUrl = ?, projectUrl = ?
       WHERE id = ?`,
      [
        author.trim(),
        (role || 'Business Owner').trim(),
        company.trim(),
        city ? city.trim() : null,
        quote.trim(),
        Math.min(5, Math.max(1, Number(rating) || 5)),
        videoUrl ? videoUrl.trim() : null,
        avatarUrl ? avatarUrl.trim() : null,
        projectUrl ? projectUrl.trim() : null,
        id,
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'Client Review updated successfully!',
    });
  } catch (error) {
    console.error('Error updating testimonial:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to update client review.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, message: 'Review ID is required.' }, { status: 400 });
    }

    await initializeDatabase();
    const db = getDbPool();
    await db.execute('DELETE FROM testimonials WHERE id = ?', [id]);

    return NextResponse.json({ success: true, message: 'Review deleted successfully.' });
  } catch (error) {
    console.error('Error deleting testimonial:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to delete review.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

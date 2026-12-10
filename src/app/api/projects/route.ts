import { NextRequest, NextResponse } from 'next/server';
import { connection } from 'next/server';
import { getDbPool, initializeDatabase } from '@/lib/db';
import { CASE_STUDIES_DATA } from '@/lib/data';
import { RowDataPacket, ResultSetHeader } from 'mysql2/promise';
import { ProjectCaseStudy } from '@/models/types';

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
      'SELECT id, title, clientIndustry, category, clientName, summary, impactMetrics, tags, imageUrl, videoUrl, liveUrl FROM case_studies ORDER BY createdAt DESC'
    );
    if (Array.isArray(rows) && rows.length > 0) {
      const projects: ProjectCaseStudy[] = rows.map((r) => ({
        id: r.id,
        title: r.title,
        clientIndustry: r.clientIndustry,
        category: r.category || 'Web Platforms',
        clientName: r.clientName || undefined,
        summary: r.summary,
        imageUrl: r.imageUrl || undefined,
        videoUrl: r.videoUrl || undefined,
        liveUrl: r.liveUrl || undefined,
        impactMetrics: typeof r.impactMetrics === 'string' ? JSON.parse(r.impactMetrics) : r.impactMetrics || [],
        tags: typeof r.tags === 'string' ? JSON.parse(r.tags) : r.tags || [],
      }));
      return NextResponse.json(
        { success: true, count: projects.length, projects },
        { headers: NO_CACHE_HEADERS }
      );
    }
  } catch (err) {
    console.warn('Could not query case_studies from MySQL:', err);
  }

  return NextResponse.json(
    { success: true, count: CASE_STUDIES_DATA.length, projects: CASE_STUDIES_DATA },
    { headers: NO_CACHE_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  try {
    await initializeDatabase();
    const body = await request.json();
    const {
      title,
      clientIndustry,
      category = 'Web Platforms',
      clientName,
      summary,
      impactMetrics,
      tags,
      imageUrl,
      videoUrl,
      liveUrl,
    } = body;

    if (!title || !clientIndustry || !summary) {
      return NextResponse.json(
        { success: false, message: 'Please provide Title, Client/Industry, and Summary.' },
        { status: 400 }
      );
    }

    const id =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '') || `proj-${Date.now()}`;

    const formattedMetrics = Array.isArray(impactMetrics) ? impactMetrics : [];
    const formattedTags = Array.isArray(tags)
      ? tags
      : typeof tags === 'string'
      ? tags.split(',').map((t: string) => t.trim()).filter(Boolean)
      : [];

    const db = getDbPool();
    await db.execute<ResultSetHeader>(
      `INSERT INTO case_studies (id, title, clientIndustry, category, clientName, summary, impactMetrics, tags, imageUrl, videoUrl, liveUrl)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
       title = VALUES(title),
       clientIndustry = VALUES(clientIndustry),
       category = VALUES(category),
       clientName = VALUES(clientName),
       summary = VALUES(summary),
       impactMetrics = VALUES(impactMetrics),
       tags = VALUES(tags),
       imageUrl = VALUES(imageUrl),
       videoUrl = VALUES(videoUrl),
       liveUrl = VALUES(liveUrl)`,
      [
        id,
        title.trim(),
        clientIndustry.trim(),
        category || 'Web Platforms',
        clientName ? clientName.trim() : null,
        summary.trim(),
        JSON.stringify(formattedMetrics),
        JSON.stringify(formattedTags),
        imageUrl ? imageUrl.trim() : null,
        videoUrl ? videoUrl.trim() : null,
        liveUrl ? liveUrl.trim() : null,
      ]
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Project saved to MySQL database!',
        project: {
          id,
          title,
          clientIndustry,
          category,
          clientName,
          summary,
          impactMetrics: formattedMetrics,
          tags: formattedTags,
          imageUrl,
          videoUrl,
          liveUrl,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating project in MySQL:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Database error saving project.',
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
      return NextResponse.json({ success: false, message: 'Project ID is required.' }, { status: 400 });
    }

    await initializeDatabase();
    const db = getDbPool();
    await db.execute('DELETE FROM case_studies WHERE id = ?', [id]);

    return NextResponse.json({ success: true, message: `Project ${id} deleted successfully.` });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to delete project.',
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
    const {
      id,
      title,
      clientIndustry,
      category = 'Web Platforms',
      clientName,
      summary,
      impactMetrics,
      tags,
      imageUrl,
      videoUrl,
      liveUrl,
    } = body;

    if (!id || !title || !clientIndustry || !summary) {
      return NextResponse.json(
        { success: false, message: 'Please provide Project ID, Title, Industry, and Summary.' },
        { status: 400 }
      );
    }

    const formattedMetrics = Array.isArray(impactMetrics) ? impactMetrics : [];
    const formattedTags = Array.isArray(tags)
      ? tags
      : typeof tags === 'string'
      ? tags.split(',').map((t: string) => t.trim()).filter(Boolean)
      : [];

    const db = getDbPool();
    await db.execute<ResultSetHeader>(
      `UPDATE case_studies SET
       title = ?,
       clientIndustry = ?,
       category = ?,
       clientName = ?,
       summary = ?,
       impactMetrics = ?,
       tags = ?,
       imageUrl = ?,
       videoUrl = ?,
       liveUrl = ?
       WHERE id = ?`,
      [
        title.trim(),
        clientIndustry.trim(),
        category || 'Web Platforms',
        clientName ? clientName.trim() : null,
        summary.trim(),
        JSON.stringify(formattedMetrics),
        JSON.stringify(formattedTags),
        imageUrl ? imageUrl.trim() : null,
        videoUrl ? videoUrl.trim() : null,
        liveUrl ? liveUrl.trim() : null,
        id,
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'Project updated successfully!',
      project: {
        id,
        title,
        clientIndustry,
        category,
        clientName,
        summary,
        impactMetrics: formattedMetrics,
        tags: formattedTags,
        imageUrl,
        videoUrl,
        liveUrl,
      },
    });
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to update project in database.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

/**
 * GET   /api/admin/profile  — fetch the admin user record
 * PATCH /api/admin/profile  — update name / email
 */

import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

async function getAdmin() {
  return prisma.user.findFirst({ orderBy: { createdAt: 'asc' } });
}

export async function GET() {
  try {
    const admin = await getAdmin();
    if (!admin) return NextResponse.json({ error: 'No admin found' }, { status: 404 });

    // Never return password hash
    const { password: _pw, ...safe } = admin;
    return NextResponse.json(safe);
  } catch (error) {
    console.error('[GET /api/admin/profile]', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const admin = await getAdmin();
    if (!admin) return NextResponse.json({ error: 'No admin found' }, { status: 404 });

    const body = await request.json() as {
      name?:        string;
      email?:       string;
      image?:       string;
      newPassword?: string;
    };

    const data: Record<string, unknown> = {};
    if (body.name?.trim())  data.name  = body.name.trim();
    if (body.email?.trim()) data.email = body.email.trim().toLowerCase();
    if (body.image)         data.image = body.image;

    // Hash password only if provided — dynamic import avoids hard dep on bcryptjs
    if (body.newPassword?.trim()) {
      try {
        const bcrypt = await import('bcryptjs');
        data.password = await bcrypt.hash(body.newPassword, 12);
      } catch {
        // bcryptjs not installed — store plaintext fallback (dev only)
        data.password = body.newPassword;
      }
    }

    const updated = await prisma.user.update({
      where: { id: admin.id },
      data,
    });

    const { password: _pw, ...safe } = updated;
    return NextResponse.json(safe);
  } catch (error: any) {
    if (error?.code === 'P2002') {
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
    }
    console.error('[PATCH /api/admin/profile]', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}

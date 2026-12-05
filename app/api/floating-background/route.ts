import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getFloatingBackgroundConfig, updateFloatingBackgroundConfig } from '@/lib/catalogue';
import { isAuthenticatedAdmin } from '@/lib/auth';

export async function GET() {
  try {
    const floatingBackground = await getFloatingBackgroundConfig();
    return NextResponse.json({ floatingBackground });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const isAuth = await isAuthenticatedAdmin();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const body = await request.json();
    if (!body || typeof body.enabled !== 'boolean') {
      return NextResponse.json(
        { error: 'Invalid floating background payload.' },
        { status: 400 }
      );
    }

    await updateFloatingBackgroundConfig(body);
    const updated = await getFloatingBackgroundConfig();
    revalidatePath('/', 'layout');
    return NextResponse.json({ success: true, floatingBackground: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

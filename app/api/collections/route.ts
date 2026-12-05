import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getCollections, saveCollection } from '@/lib/catalogue';
import { isAuthenticatedAdmin } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const wantHidden = searchParams.get('include_hidden') === 'true';
    const isAuth = wantHidden ? await isAuthenticatedAdmin() : false;

    const collections = await getCollections(isAuth);
    return NextResponse.json({ collections });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const isAuth = await isAuthenticatedAdmin();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized. Administrator credentials required.' }, { status: 401 });
    }

    const body = await request.json();
    const result = await saveCollection(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    revalidatePath('/', 'layout');
    return NextResponse.json({ success: true, collection: result.collection });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

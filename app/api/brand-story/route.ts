import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getBrandStoryConfig, updateBrandStoryConfig } from '@/lib/catalogue';
import { isAuthenticatedAdmin } from '@/lib/auth';

export async function GET() {
  try {
    const brandStory = await getBrandStoryConfig();
    return NextResponse.json({ brandStory });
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
    if (!body?.heading || !body?.description) {
      return NextResponse.json(
        { error: 'Heading and description are required.' },
        { status: 400 }
      );
    }

    await updateBrandStoryConfig(body);
    const updated = await getBrandStoryConfig();
    revalidatePath('/', 'layout');
    return NextResponse.json({ success: true, brandStory: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

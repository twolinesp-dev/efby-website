import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getHomepageShowcase, updateHomepageShowcase } from '@/lib/catalogue';
import { isAuthenticatedAdmin } from '@/lib/auth';

export async function GET() {
  try {
    const showcase = await getHomepageShowcase();
    return NextResponse.json({ showcase });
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
    if (!body?.flagship || !body?.secondary_top || !body?.secondary_bottom) {
      return NextResponse.json(
        { error: 'Invalid showcase payload. All three showcase cards are required.' },
        { status: 400 }
      );
    }

    await updateHomepageShowcase(body);
    const updated = await getHomepageShowcase();
    revalidatePath('/', 'layout');
    return NextResponse.json({ success: true, showcase: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

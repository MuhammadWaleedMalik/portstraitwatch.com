import connectDB from '@/lib/mongodb';
import Config from '@/models/Config';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

async function checkAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return false;
  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    return decoded.role === 'admin';
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    await connectDB();
    const config = await Config.findOne({ key: 'siteConfig' });
    return NextResponse.json({ config: config?.value || {} });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!await checkAdmin()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    await connectDB();
    const config = await Config.findOneAndUpdate(
      { key: 'siteConfig' },
      { value: body },
      { upsert: true, new: true }
    );
    return NextResponse.json({ message: 'Config updated successfully', config: config.value });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

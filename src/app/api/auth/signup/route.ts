import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, fullName, email, password, description, experience, age } = await req.json();

    if (!name || !email || !password || !fullName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Check if it's the admin from env
    const role = (email === process.env.ADMIN_EMAIL) ? 'admin' : 'user';

    const user = await User.create({
      name,
      fullName,
      email,
      password: hashedPassword,
      description,
      experience,
      age,
      role
    });

    return NextResponse.json({ message: 'User created successfully', user: { id: user._id, email: user.email, name: user.name } }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

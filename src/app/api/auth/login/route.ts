import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // Special check for hardcoded admin if not in DB yet? 
    // The user said: "admin email is admin@gmail.com and password is admin@123456"
    // and "store them in env so we can change them with passage of time"
    
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    let user;
    if (email === adminEmail && password === adminPassword) {
      // Logic for admin login using env credentials
      // We should still have an admin record in DB for consistency, or mock it.
      // Let's see if user exists in DB
      user = await User.findOne({ email }).select('+password');
      if (!user) {
        // Auto-create admin if it doesn't exist
        const hashedPassword = await bcrypt.hash(adminPassword!, 12);
        user = await User.create({
          name: 'Admin',
          fullName: 'Main Administrator',
          email: adminEmail,
          password: hashedPassword,
          role: 'admin'
        });
      } else {
         // Verify password (even if it's the admin from env, we check DB or use env)
         const isMatch = await bcrypt.compare(password, user.password);
         if (!isMatch) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
    } else {
      user = await User.findOne({ email }).select('+password');
      if (!user) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: '1d' }
    );

    const response = NextResponse.json({
      message: 'Login successful',
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });

    (await cookies()).set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 86400, // 1 day
      path: '/',
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

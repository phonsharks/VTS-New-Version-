import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { User } from "../../../../../backend/models/User";
import connectDB from "../../../../lib/mongodb";
import { z } from "zod";

const registerSchema = z.object({
  email: z.string().email("Geçerli bir email adresi giriniz"),
  password: z.string().min(6, "Şifre en az 6 karakter olmalıdır"),
  name: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Veri doğrulama
    const validatedData = registerSchema.parse(body);

    // MongoDB'ye bağlan
    await connectDB();

    // Email kontrolü
    const existingUser = await User.findOne({ email: validatedData.email });

    if (existingUser) {
      return NextResponse.json(
        { error: "Bu email adresi zaten kullanımda" },
        { status: 400 }
      );
    }

    // Şifre hashleme
    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    // Yeni kullanıcı oluşturma
    const newUser = await User.create({
      email: validatedData.email,
      password: hashedPassword,
      name: validatedData.name
    });

    // Hassas bilgileri çıkararak yanıt döndürme
    const userResponse = {
      id: newUser._id.toString(),
      email: newUser.email,
      name: newUser.name
    };

    return NextResponse.json(
      { message: "Kayıt başarılı", user: userResponse },
      { status: 201 }
    );

  } catch (error) {
    console.error("Kayıt hatası:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Geçersiz veri formatı", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Kayıt işlemi sırasında bir hata oluştu" },
      { status: 500 }
    );
  }
} 
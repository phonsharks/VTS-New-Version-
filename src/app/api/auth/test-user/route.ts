import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { User } from "../../../../../backend/models/User";
import connectDB from "../../../../lib/mongodb";

export async function GET() {
  try {
    await connectDB();

    const testUser = {
      email: "testdemo@gmail.com",
      password: "123456",
      name: "Test Demo"
    };

    // Email kontrolü
    let user = await User.findOne({ email: testUser.email });
    
    if (!user) {
      // Şifre hash'leme
      const hashedPassword = await bcrypt.hash(testUser.password, 10);

      // Test kullanıcısını oluştur
      user = await User.create({
        email: testUser.email,
        password: hashedPassword,
        name: testUser.name
      });

      return NextResponse.json(
        { message: "Test kullanıcısı başarıyla oluşturuldu", success: true },
        { status: 201 }
      );
    }

    // Mevcut kullanıcının şifresini güncelle
    const hashedPassword = await bcrypt.hash(testUser.password, 10);
    user.password = hashedPassword;
    await user.save();

    return NextResponse.json(
      { message: "Test kullanıcısı şifresi güncellendi", success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("Test kullanıcısı işlemi hatası:", error);
    return NextResponse.json(
      { message: "İşlem sırasında bir hata oluştu", success: false, error: error instanceof Error ? error.message : 'Bilinmeyen hata' },
      { status: 500 }
    );
  }
} 
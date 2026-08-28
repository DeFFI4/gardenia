import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(1),
  contact: z.string().min(3),
  subject: z.string().min(1),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = contactSchema.parse(body);

    // Здесь можно отправить email или сохранить в базу
    console.log('Contact form:', data);

    return NextResponse.json(
      { message: 'Сообщение отправлено! Мы ответим в ближайшее время.' },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: 'Проверьте правильность заполнения полей' },
      { status: 400 }
    );
  }
}

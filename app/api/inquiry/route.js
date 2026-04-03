import {NextResponse} from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const requiredFields = ['name', 'email', 'phone', 'service', 'message'];

  const missingField = requiredFields.find(field => !body?.[field]?.trim?.());

  if (missingField) {
    return NextResponse.json(
      {
        message: `Please enter your ${missingField}.`,
      },
      {status: 400},
    );
  }

  return NextResponse.json({
    message:
      'Thanks for reaching out. Your inquiry has been received and our team will contact you shortly.',
  });
}

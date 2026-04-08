import { supabase } from '@/lib/supabase';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { letterId } = await req.json();

  const { data: letter } = await supabase
    .from('letters')
    .select('*')
    .eq('id', letterId)
    .single();

  if (letter && !letter.sent) {
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: letter.email,
      subject: 'A Message From Your Past Self',
      text: letter.content,
    });

    await supabase.from('letters').update({ sent: true }).eq('id', letterId);
  }

  return NextResponse.json({ delivered: true });
}
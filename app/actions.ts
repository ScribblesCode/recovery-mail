'use server'; // This must be line 1

import { supabase } from '@/lib/supabase';
import { Client } from "@upstash/qstash";
import { redirect } from 'next/navigation';

const qstash = new Client({ token: process.env.QSTASH_TOKEN! });

export async function sendLetter(formData: FormData) {
  const email = formData.get('email') as string;
  const content = formData.get('content') as string;
  const delay = formData.get('delay') as string;

  // 1. Save the letter to Supabase
  const { data, error } = await supabase
    .from('letters')
    .insert([{ email, content }])
    .select()
    .single();

  if (error) throw new Error(error.message);

  // 2. This is the publishJSON block that sends data to Upstash
  await qstash.publishJSON({
    url: `https://fruity-times-mate.loca.lt/api/deliver`,
    body: { letterId: data.id },
    delay: delay,
    headers: {
      // This header is required to bypass the warning page in your screenshot
      "bypass-tunnel-reminder": "true" 
    }
  });

  redirect('/?success=true');
}
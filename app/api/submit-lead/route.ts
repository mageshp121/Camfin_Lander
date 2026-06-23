import { NextRequest, NextResponse } from 'next/server';
import { leadSchema } from '@/lib/validations';

// ─── Approach A (Active): Google Apps Script Web App ─────────────────────────
//
// Setup instructions:
// 1. Open your target Google Sheet
// 2. Go to Extensions → Apps Script
// 3. Paste this script and save:
//
//   function doPost(e) {
//     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
//     var d = e.parameter;
//     sheet.appendRow([d.timestamp, d.name, d.phone, d.course, d.branch, d.source]);
//     return ContentService.createTextOutput('OK');
//   }
//
// 4. Click Deploy → New deployment → Web App
//    Execute as: Me | Who has access: Anyone
// 5. Copy the generated URL and add it to .env.local:
//    GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
//
// ─── Approach B (Scaffolded, not active): googleapis Service Account ─────────
//
// Required env vars:
//   GOOGLE_SERVICE_ACCOUNT_EMAIL=your-sa@project.iam.gserviceaccount.com
//   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
//   GOOGLE_SHEET_ID=your_sheet_id
//
// import { google } from 'googleapis';
// async function appendViaServiceAccount(row: string[]) {
//   const auth = new google.auth.JWT({
//     email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
//     key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
//     scopes: ['https://www.googleapis.com/auth/spreadsheets'],
//   });
//   const sheets = google.sheets({ version: 'v4', auth });
//   await sheets.spreadsheets.values.append({
//     spreadsheetId: process.env.GOOGLE_SHEET_ID,
//     range: 'Sheet1!A:F',
//     valueInputOption: 'RAW',
//     requestBody: { values: [row] },
//   });
// }

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid form data', details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { name, phone, course, branch, source = 'unknown' } = parsed.data;
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (!webhookUrl) {
      // Log lead locally if webhook not configured
      console.log('[CAMFiN Lead]', { timestamp, name, phone, course, branch, source });
      return NextResponse.json({ success: true });
    }

    // Approach A: send to Apps Script webhook
    const formData = new URLSearchParams({ timestamp, name, phone, course, branch, source });
    const res = await fetch(webhookUrl, {
      method: 'POST',
      body: formData,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    if (!res.ok) {
      console.error('[CAMFiN Lead] Webhook error:', res.status, await res.text());
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[CAMFiN Lead] Error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

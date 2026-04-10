import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, paymentMethod, name } = body;

    // Convert amount to cents (e.g., 500 pesos = 50000 cents)
    const amountInCents = Math.round(parseFloat(amount) * 100);

    const options = {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        // Secret Key passed from user request
        authorization: 'Basic ' + Buffer.from((process.env.PAYMONGO_SECRET_KEY || '') + ':').toString('base64')
      },
      body: JSON.stringify({
        data: {
          attributes: {
            billing: {
              name: name || 'Generous Donor',
            },
            send_email_receipt: false,
            show_description: true,
            show_line_items: true,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/donation`,
            description: 'PetConnect Donation',
            line_items: [
              {
                currency: 'PHP',
                amount: amountInCents,
                name: 'Digital Sanctuary Donation',
                quantity: 1
              }
            ],
            // PayMongo takes 'gcash', 'paymaya', 'qrph' etc for QR codes.
            // For card it takes 'card'.
            payment_method_types: paymentMethod === 'qrcode' ? ['gcash', 'paymaya', 'qrph'] : ['card'],
            success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/donation?success=true`
          }
        }
      })
    };

    const res = await fetch('https://api.paymongo.com/v1/checkout_sessions', options);
    const json = await res.json();

    if (json.errors) {
      return NextResponse.json({ error: json.errors[0].detail }, { status: 400 });
    }

    return NextResponse.json({ checkoutUrl: json.data.attributes.checkout_url });
  } catch (error) {
    console.error('PayMongo API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

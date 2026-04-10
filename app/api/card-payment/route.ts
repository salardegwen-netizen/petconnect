import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, name, cardNumber, expMonth, expYear, cvc } = body;

    const amountInCents = Math.round(parseFloat(amount) * 100);
    const secretKey = 'Basic ' + Buffer.from((process.env.PAYMONGO_SECRET_KEY || '') + ':').toString('base64');

    const publicKey = 'Basic ' + Buffer.from((process.env.NEXT_PUBLIC_PAYMONGO_PUBLIC_KEY || '') + ':').toString('base64');

    // 1. Create Payment Method (Card)
    const pmReq = await fetch('https://api.paymongo.com/v1/payment_methods', {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json', authorization: publicKey },
      body: JSON.stringify({
        data: {
          attributes: {
            details: { 
              card_number: cardNumber.replace(/\s+/g, ''), 
              exp_month: parseInt(expMonth), 
              exp_year: parseInt(expYear) >= 100 ? parseInt(expYear) : parseInt(expYear) + 2000, 
              cvc: cvc 
            },
            type: 'card',
            billing: { name: name || 'Generous Donor', email: 'donor@example.com' }
          }
        }
      })
    });
    
    const pmRes = await pmReq.json();
    if (pmRes.errors) return NextResponse.json({ error: pmRes.errors[0].detail }, { status: 400 });
    const paymentMethodId = pmRes.data.id;

    // 2. Create Payment Intent
    const piReq = await fetch('https://api.paymongo.com/v1/payment_intents', {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json', authorization: secretKey },
      body: JSON.stringify({
        data: {
          attributes: { amount: amountInCents, payment_method_allowed: ['card'], currency: 'PHP', description: 'PetConnect Donation' }
        }
      })
    });
    
    const piRes = await piReq.json();
    if (piRes.errors) return NextResponse.json({ error: piRes.errors[0].detail }, { status: 400 });
    const paymentIntentId = piRes.data.id;

    // 3. Attach Payment Method to Intent
    const attachReq = await fetch(`https://api.paymongo.com/v1/payment_intents/${paymentIntentId}/attach`, {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json', authorization: secretKey },
      body: JSON.stringify({
        data: {
          attributes: { payment_method: paymentMethodId, return_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/donation?success=true` }
        }
      })
    });
    
    const attachRes = await attachReq.json();
    if (attachRes.errors) return NextResponse.json({ error: attachRes.errors[0].detail }, { status: 400 });

    // 4. Handle 3DS or Success
    const status = attachRes.data.attributes.status;
    if (status === 'awaiting_next_action') {
      return NextResponse.json({ checkoutUrl: attachRes.data.attributes.next_action.redirect.url });
    } else if (status === 'succeeded') {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Card API Error:', error);
    return NextResponse.json({ error: 'Internal server error processing card.' }, { status: 500 });
  }
}

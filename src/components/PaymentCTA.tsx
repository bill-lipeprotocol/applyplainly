'use client';

export function PaymentCTA() {
  const paymentLink = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;

  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-950">Get 10 more application rewrites for $5</h2>
      {paymentLink ? (
        <a
          href={paymentLink}
          className="mt-4 inline-flex rounded-md bg-gray-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2"
        >
          Continue to payment
        </a>
      ) : (
        <p className="mt-3 text-sm font-medium text-gray-600">Payment link coming soon.</p>
      )}
    </section>
  );
}

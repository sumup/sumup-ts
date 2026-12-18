import { randomUUID } from "node:crypto";
import SumUp, { type CheckoutCreateRequest } from "@sumup/sdk";

const client = new SumUp({
  apiKey: process.env.SUMUP_API_KEY,
});

async function main() {
  const merchantCode = process.env.SUMUP_MERCHANT_CODE;
  if (!merchantCode) {
    console.warn(
      "Missing merchant code, please specify merchant code using SUMUP_MERCHANT_CODE env variable.",
    );
    return;
  }

  const merchant = await client.merchants.get(merchantCode);
  console.info({ merchant });

  const merchant2 = await client.merchants.getWithResponse(merchantCode);
  console.info({ merchant2 });

  const request: CheckoutCreateRequest = {
    amount: 19,
    checkout_reference: randomUUID(),
    currency: "EUR",
    merchant_code: merchantCode,
  };

  const checkout = await client.checkouts.create(request);

  if (!checkout.id) {
    throw new Error("Checkout response did not include an ID");
  }

  // Use test card details only with a test account.
  const result = await client.checkouts.process(checkout.id, {
    card: {
      type: "VISA",
      cvv: "123",
      expiry_month: "12",
      expiry_year: "2030",
      name: "Boaty McBoatface",
      number: "4200000000000042",
    },
    payment_type: "card",
  });

  console.info({ result });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

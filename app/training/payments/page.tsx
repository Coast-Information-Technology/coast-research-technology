import PolicyPage from "@/components/PolicyPage";
import {socialPreview} from "@/lib/share-image";
const title="Payments and refunds";
const lead="Confirm the programme, total tuition and payment dates with CRT admissions before you pay.";
export const metadata={title:title+" | CRT",description:lead,alternates:{canonical:"/training/payments"},twitter: {card:"summary_large_image" as const,images:[socialPreview("/training/payments")]},
    openGraph: { url:"/training/payments", images:[socialPreview("/training/payments")]}};
const sections=[
  [
    "Professional programmes",
    "Tuition for each of the six seven-month professional programmes is ₦500,000. Pay ₦500,000 once, ₦250,000 twice, or ₦200,000 followed by ₦150,000 and ₦150,000. Agree on due dates with admissions before choosing instalments."
  ],
  [
    "Other programmes",
    "The professional payment plan applies only to the seven-month professional programmes. Confirm the fee, duration and payment options for an accelerator or IT/SIWES placement separately."
  ],
  [
    "Making a payment",
    "Apply in person. After admission, confirm payment instructions directly with CRT and keep your payment reference and receipt. Contact admissions if your payment has not been acknowledged. Never send a PIN, password or one-time code."
  ],
  [
    "Cancelling or requesting a refund",
    "Ask admissions for the applicable written cancellation and refund conditions before paying. If you need to withdraw, defer, report a duplicate payment or request a refund, contact CRT promptly using the email below. Include your name, programme, payment date, amount, reference and the reason for the request. Keep sensitive banking details out of the message."
  ],
  [
    "Review of a request",
    "CRT will need to check the payment and the circumstances of the request against the agreed terms and applicable rights. Ask for the outcome, any calculation and the expected payment date in writing. A request alone does not confirm a refund. Your statutory rights remain unaffected."
  ]
];
export default function Page(){return <PolicyPage title={title} lead={lead} sections={sections} />}

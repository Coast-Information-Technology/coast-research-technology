# Office visits

This feature branch uses the existing Next.js app and MongoDB driver. Appointment submissions use the booking API. Other enquiries still use Netlify Forms.

## Setup

Set CRT_BOOKING_MONGODB_URI to a server-only URI naming a dedicated MongoDB database on a transaction-capable replica set. Grant access to visitSlots and visitRequests. Set CRT_BOOKING_STAFF_KEY to a server-only, randomly generated bearer secret of at least 32 characters. Never expose either value in client configuration. The shared key is for private review. Connect CRT staff identity, permissions, audit records and request rate limits before public rollout.

## Operations

At /staff/visits publish individual weekday times for the coming four weeks. Times start closed. Leave holidays closed. The calendar starts tomorrow in Nigeria and offers half-hour intervals from 10 am to 4 pm. Refresh regularly for pending requests. Several visitors can request one time. Accepting or rescheduling reserves the slot. Review other pending requests for the same time and offer alternatives. Declining a pending request leaves the time available. Agree on changes directly with the visitor and notify them manually by phone or email. There is no automatic outbound notification. The decision screen lists pending requests and current or future visits. Records remain in MongoDB.

## Verification

With test data, open two slots, submit two requests for the same time via /contact?visit=admissions#appointments, confirm that only one can be accepted, reschedule to the second slot, and verify that the first reopens. Check that blank reasons, closed times and unauthorised decisions are rejected.

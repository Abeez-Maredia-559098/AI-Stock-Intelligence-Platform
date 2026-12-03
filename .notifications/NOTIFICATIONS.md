# Notifications

The Notifications page is available from the rightmost bell beside the navigation buttons. The bell is hidden on the Notifications page and is also present in the Risk Indicators workspace. In-app notices are account-specific, show the latest 100 results, can be marked read and refresh every 30 seconds while the page is open.

A notification is created in the same Convex mutation that confirms a saved prediction's actual return. Repeated reconciliation does not duplicate it. Notifications apply to results confirmed after deployment; historical settled predictions are not replayed.

## Email and SMS setup

Add the settings below to the Python backend's `.env.local` (or its hosting environment). Never put these credentials in frontend `VITE_` variables or commit them to Git.

```dotenv
RESEND_API_KEY=your_resend_api_key
NOTIFICATION_EMAIL_FROM=Stock Intelligence <alerts@your-verified-domain.com>
TWILIO_ACCOUNT_SID=AC_your_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_MESSAGING_SERVICE_SID=your_twilio_messaging_service_sid
# Alternatively, use a Twilio sending number instead of a Messaging Service:
# TWILIO_PHONE_NUMBER=+14165551234
```

Resend requires a configured sender/domain; Twilio requires an enabled SMS sender or Messaging Service and destination coverage. Provider account restrictions and SMS charges still apply. Integration references: [Resend Send Email](https://resend.com/docs/api-reference/emails/send-email), [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys), [Twilio Message resource](https://www.twilio.com/docs/messaging/api/message-resource).

The app shows each channel as unavailable until its required settings are present. Presence of credentials is a configuration check, not proof of working provider authorization or successful delivery.

In Notifications, choose Email or SMS, enter a contact, request a six-digit code, verify it, select the result-alert checkbox and save preferences. International phone numbers must use E.164 format, for example `+14165551234`. Contacts are not activated by simply typing an address. Codes expire after 10 minutes, permit five attempts and have a one-minute resend cooldown. At most five verification messages per signed-in account per UTC day are allowed. Codes are stored only as owner-bound HMAC digests. Changing delivery channel requires that channel's verified contact. Disabling alerts suppresses queued messages when the worker next claims them; a request already accepted by a provider cannot be recalled.

Only new confirmed results after opt-in are externally queued. In-app notices work without provider credentials and without external opt-in. Results include the ticker, predicted move, actual move, direction outcome and target dates. They do not contain portfolio positions.

## Runtime and deployment

The existing persistent prediction-comparison worker reconciles actual market results and then dispatches queued notifications in the same hourly cycle. Restart the Python backend after installing code. For serverless hosting, run the persistent worker separately:

```powershell
python -m sp500_ml.prediction_store
```

For an existing queue, a separate dispatcher can run every minute:

```powershell
python -m sp500_ml.notifications
```

Or process one queue batch:

```powershell
python -m sp500_ml.notifications --once
```

The dispatcher does not fetch or settle market outcomes itself; the comparison worker creates those result events. Closing the browser does not stop a running backend worker, but an idle serverless function is not a persistent worker.

The new schema and functions have been applied to the configured development deployment. Other deployments need `convex dev --once` for their selected development environment or the project's normal reviewed production deployment process. No production environment is changed by this development installation.

## Delivery states

- Queued: waiting for a configured provider and worker.
- Processing: one worker has claimed the job atomically.
- Accepted: the provider returned an email ID or Message SID. This does not prove inbox or handset delivery; provider delivery callbacks are not implemented.
- Failed: the provider rejected the request.
- Unknown: timeout, missing acceptance ID, or an abandoned processing claim. Such attempts are not automatically resent, to avoid duplicate SMS/email.
- Skipped: preferences changed before dispatch.

Resend requests use a stable idempotency key. Both channels use an atomic database claim. Abandoned processing claims become unknown after ten minutes when the dispatcher runs. Failed and unknown jobs remain visible in the in-app notification; automatic resend is intentionally not enabled. No real external send was used to validate this installation because provider credentials are not configured.

## Tests

```powershell
python -m unittest tests.test_notifications tests.test_fast_prediction_save
node --test tests/convex_notifications.test.mjs tests/convex_predictions.test.mjs
node --experimental-strip-types --test frontend/src/pageNavigation.test.mjs
npm --prefix frontend run build
```

Coverage includes owner isolation, verified opt-in, throttling/attempt limits, transactional settlement notification creation, deduplication, changing preferences, exclusive queue claims, uncertain-delivery handling, provider acceptance semantics, validation and navigation.

## Possible next features (not implemented)

Model-training completion; accepted self-learning corrections; user-defined price targets; portfolio concentration/drawdown alerts; daily prediction summaries; quiet hours; provider-confirmed delivery callbacks.

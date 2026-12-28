# Auth plan

UI reference: the SHEIN sign-in page. Follow its layout and email-first flow, with our own name and copy.

## Step 1: Sign in (current)

- `/login`: enter the email, continue, then enter the password.
- Store the session in `httpOnly` cookies: access token, refresh token and user id.
- An unknown email and a wrong password show the same message.
- Tell the user when the email is not verified yet.

## Next steps

1. Sign out, token refresh and protected pages.
2. Registration, email verification and resend. After the email step, send new users to registration. This needs a `check-email` endpoint in the backend.
3. Forgot and reset password.

## Out of scope

Phone number, Google and Facebook sign-in, first-order discount, country picker. The backend does not support them.

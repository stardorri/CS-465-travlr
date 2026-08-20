# CS 465 Module Seven Security Testing

The Module Seven implementation follows the Full Stack Guide security flow: local users are stored in MongoDB with salted password hashes, `/api/register` and `/api/login` return one-hour JWTs, and administrative trip mutation endpoints require a Bearer token. The Angular SPA stores the JWT under `travlr-token`, exposes Login/Logout navigation, hides Add/Edit controls when logged out, and adds the Authorization header through an HTTP interceptor.

## Setup

1. From the `CS-465-travlr` root, run `npm install` and then `npm start`.
2. From `app_admin`, run `npm install` and then `npm start`.
3. Ensure MongoDB is running and the `travlr` database contains the trip seed data.
4. The `.env` file must define `JWT_SECRET`. It is intentionally ignored by Git; `.env.example` documents the required variable.

## Postman tests

Import `Module7_Postman_Collection.json` into Postman and run the requests in order. The collection uses mock admin data (`module7.admin@example.com` / `TravlrPass123!`). Registration and login exercise the new user endpoints. A successful login saves the returned JWT into the collection variable `token`. The protected PUT request sends that token as Bearer authentication. The final request intentionally omits the token and should return HTTP 401.

If the mock email was already registered, the register request returns 409; continue with the login request using the same credentials. If you change the sample trip code, also update the body so its `code` value matches an existing trip record.

## Front-end verification

Open `http://localhost:4200`. While logged out, the trip list remains readable but the Add Trip and Edit controls are hidden. Use **Log In** and enter any nonblank Name plus the registered email and password. After successful authentication, Add Trip and Edit controls appear. Create, update, and delete operations are sent with the JWT in the Authorization header. Selecting **Log Out** removes `travlr-token` from browser local storage and hides the administrative controls again.

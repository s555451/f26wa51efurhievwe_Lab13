# WA Lab 13 – Parts 1 and 2

## Part 1
The collection page already includes an Update link for every record in `views/mydata.pug`:
`/mydata/update?id=${item._id}`. Open `/mydata` in the browser and confirm each record displays its Update link.

## Part 2
Added Passport, Passport Local, Passport Local Mongoose, and Express Session dependencies.
Added `models/account.js` and Passport/session configuration in `app.js`.

## Before running
1. Run `npm install` in the project folder. This refreshes `package-lock.json` for the added dependencies.
2. Ensure `.env` contains `MONGODB_URI=...` and a strong `SESSION_SECRET=...`.
3. Run `npm start` and check that the app starts and connects to MongoDB.

This assignment scope stops at Parts 1–2. Registration/login pages and routes are Part 3, so they are not included here.

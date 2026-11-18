# Assignment 12 – Mydata CRUD Application

This project extends the existing Assignment 11 Express/Mongoose application.

## Features added for Assignment 12

- REST API: GET all, POST, GET one, PUT one, and DELETE one (`/resource/mydatas`).
- Browser collection listing with Detail, Update, and Delete links.
- Pug pages for Create, Detail, Update, and Delete.
- Missing/invalid record IDs are handled with a not-found response on Detail, Update, and Delete pages.
- Basic responsive styling for the collection and forms.

## Run locally

1. Install dependencies with `npm install`.
2. Create a `.env` file in the project root with your MongoDB Atlas connection string:

   `MONGODB_URI=your_mongodb_atlas_connection_string`

3. Start the app with `npm start`.
4. Open `http://localhost:3000/mydata`.

Do not commit or share your `.env` file. Set `MONGODB_URI` in Render's Environment settings for deployment.

## Routes

### Browser pages

- `/mydata` – collection listing
- `/mydata/create` – create form
- `/mydata/detail?id=RECORD_ID` – detail page
- `/mydata/update?id=RECORD_ID` – update form
- `/mydata/delete?id=RECORD_ID` – delete confirmation

### REST API

- `GET /resource/mydatas`
- `POST /resource/mydatas`
- `GET /resource/mydatas/:id`
- `PUT /resource/mydatas/:id`
- `DELETE /resource/mydatas/:id`

For POST and PUT, send `name`, `category`, and `description` in the request body.

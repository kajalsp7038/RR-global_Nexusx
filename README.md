# RR Global Nexusx — Website (HTML/CSS/JS + Node/Express + MongoDB)

A full website for RR Global Nexusx (Import, Export, Legal Services, Cybersecurity)
built with plain HTML, CSS, and JavaScript on the frontend, and a Node.js + Express +
MongoDB backend to handle the contact form. Includes a Postman collection for testing
the API.

## Folder structure

```
RR_Global_Nexusx/
├── frontend/              Plain HTML / CSS / JS site
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── assets/logo.jpeg
├── backend/                Node.js + Express + MongoDB API
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── config/db.js
│   ├── models/Contact.js
│   ├── controllers/contactController.js
│   └── routes/contactRoutes.js
├── postman/
│   └── RR_Global_Nexusx.postman_collection.json
└── README.md
```

## 1. Set up MongoDB

Use either:
- **Local MongoDB** — install MongoDB Community Server and run it (default: `mongodb://127.0.0.1:27017`).
- **MongoDB Atlas (cloud, free tier)** — create a cluster at https://www.mongodb.com/atlas and copy the connection string.

## 2. Run the backend

```bash
cd backend
npm install
cp .env.example .env       # then edit .env with your MongoDB URI
npm run dev                # or: npm start
```

The server starts at `http://localhost:5000` and also serves the frontend automatically,
so you can just open `http://localhost:5000` in your browser.

## 3. Run the frontend on its own (optional)

You can also open `frontend/index.html` directly in a browser, or serve it with any
static server (e.g. VS Code Live Server). The contact form calls the API at
`http://localhost:5000/api` — update `API_BASE_URL` in `frontend/js/script.js` if your
backend runs elsewhere.

## 4. Test the API with Postman

1. Open Postman → Import → select `postman/RR_Global_Nexusx.postman_collection.json`.
2. Run **Health Check** to confirm the server is up.
3. Run **Create Contact Enquiry** to save a submission to MongoDB.
4. Run **Get All Contact Enquiries** to see saved entries, copy an `_id` into the
   `contactId` collection variable, then try **Get Contact Enquiry By ID** and
   **Delete Contact Enquiry**.

## API Endpoints

| Method | Endpoint            | Description                |
|--------|----------------------|-----------------------------|
| GET    | /api/health          | Health check                |
| POST   | /api/contact          | Create a new enquiry        |
| GET    | /api/contact          | Get all enquiries           |
| GET    | /api/contact/:id      | Get one enquiry by ID       |
| DELETE | /api/contact/:id      | Delete an enquiry by ID     |

## Notes

- The frontend is a single-page site (`index.html`) — navigation switches sections with
  JavaScript, no page reloads.
- The contact form on the **Contact** page posts directly to MongoDB via the backend API.
- Update the logo, colors (`--navy` / `--gold` in `style.css`), and placeholder contact
  details (email/phone/address) as needed.

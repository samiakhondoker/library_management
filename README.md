# Library Management System

A complete Library Management Website built with Next.js, MongoDB, NextAuth, and shadcn UI.

## Tech Stack

- **Next.js 14** (App Router)
- **JavaScript** (No TypeScript)
- **Tailwind CSS**
- **shadcn UI** components
- **MongoDB Atlas** (Native MongoDB driver, no Mongoose)
- **NextAuth** for authentication
- **bcryptjs** for password hashing

## Features

### Authentication
- User registration with email and password
- Secure login with NextAuth
- Password hashing with bcrypt
- Protected routes with middleware
- Session management

### Book Management
- Add new books (title, author, copies)
- Edit existing books
- Delete books
- View all books in a table
- Real-time updates

### Issue/Borrow Management
- Issue books to students
- Track issue dates
- Return books
- View all issues with status
- Automatic availability checking

### Dashboard
- Total Books count
- Total Copies count
- Issued Books count
- Available Books count
- Quick action buttons

## Project Structure

```
library-management/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.js    # NextAuth configuration
│   │   │   └── register/route.js         # Registration API
│   │   ├── books/
│   │   │   ├── route.js                  # GET, POST books
│   │   │   └── [id]/route.js             # GET, PUT, DELETE book
│   │   └── issues/
│   │       ├── route.js                  # GET, POST issues
│   │       └── [id]/route.js             # GET, PUT, PATCH issue
│   ├── books/
│   │   ├── page.js                       # List all books
│   │   ├── add/page.js                   # Add new book
│   │   └── edit/[id]/page.js             # Edit book
│   ├── issues/
│   │   ├── page.js                       # List all issues
│   │   └── new/page.js                   # Issue new book
│   ├── dashboard/
│   │   └── page.js                       # Dashboard with stats
│   ├── login/
│   │   └── page.js                       # Login page
│   ├── register/
│   │   └── page.js                       # Registration page
│   ├── layout.js                         # Root layout
│   ├── page.js                           # Home page
│   ├── providers.js                      # Session and Toast providers
│   └── globals.css                       # Global styles
├── components/
│   ├── ui/                               # shadcn UI components
│   │   ├── button.js
│   │   ├── card.js
│   │   ├── dialog.js
│   │   ├── input.js
│   │   ├── label.js
│   │   ├── table.js
│   │   ├── toast.js
│   │   └── toaster.js
│   └── navbar.js                         # Navigation component
├── lib/
│   ├── mongodb.js                        # MongoDB connection
│   ├── models.js                         # Database operations
│   └── utils.js                          # Utility functions
├── hooks/
│   └── use-toast.js                      # Toast hook
├── middleware.js                         # Route protection
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_key_here
```

**How to get MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password
6. Replace `<dbname>` with `library_management` (or your preferred database name)

**How to generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm start
```

## Database Collections

The application uses the following collections in MongoDB:

- **users**: Stores user accounts (email, hashed password)
- **books**: Stores book information (title, author, copies)
- **issues**: Stores book issue records (studentName, bookId, issueDate, returnDate, status)

## API Routes

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Books
- `GET /api/books` - Get all books
- `POST /api/books` - Create a new book
- `GET /api/books/[id]` - Get a specific book
- `PUT /api/books/[id]` - Update a book
- `DELETE /api/books/[id]` - Delete a book

### Issues
- `GET /api/issues` - Get all issues
- `POST /api/issues` - Create a new issue
- `GET /api/issues/[id]` - Get a specific issue
- `PUT /api/issues/[id]` - Update an issue
- `PATCH /api/issues/[id]` - Return a book (updates status to 'returned')

## Pages

- `/` - Home page (public)
- `/login` - Login page (public)
- `/register` - Registration page (public)
- `/dashboard` - Dashboard with statistics (protected)
- `/books` - List all books (protected)
- `/books/add` - Add new book (protected)
- `/books/edit/[id]` - Edit book (protected)
- `/issues` - List all issues (protected)
- `/issues/new` - Issue new book (protected)

## Features in Detail

### Authentication Flow
1. User registers with email and password
2. Password is hashed using bcrypt
3. User logs in with credentials
4. NextAuth creates a JWT session
5. Middleware protects routes based on session

### Book Management
- All CRUD operations are available
- Validation ensures required fields are present
- Copies must be a positive number
- Books are stored with creation timestamps

### Issue Management
- Before issuing, system checks available copies
- Issues are created with 'issued' status
- Books can be returned, updating status to 'returned'
- Issue dates and return dates are tracked

### Dashboard Statistics
- Calculates total books, copies, issued, and available
- Updates in real-time based on current data
- Provides quick access to common actions

## Security Features

- Password hashing with bcrypt (10 rounds)
- Protected API routes with session validation
- Middleware-based route protection
- Input validation on all forms
- Error handling throughout the application

## Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB URI is correct
- Check that your IP is whitelisted in MongoDB Atlas
- Ensure your database user has proper permissions

### Authentication Issues
- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your domain
- Clear browser cookies if session issues persist

### Build Errors
- Ensure all dependencies are installed
- Check Node.js version (requires 18+)
- Verify all environment variables are set

## License

This project is open source and available for educational purposes.


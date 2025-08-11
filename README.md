# BlueStock IPO Platform

A modern full-stack web application for IPO (Initial Public Offering) management and subscription, built with the MERN stack and PostgreSQL.

## Features

- 🔐 **User Authentication**: JWT-based authentication with registration and login
- 📊 **IPO Listings**: View and manage upcoming IPOs with detailed information
- 💳 **IPO Subscription**: Subscribe to IPOs with user authentication
- 📱 **Responsive Design**: Mobile-first design with modern UI/UX
- ❓ **FAQ Section**: Comprehensive FAQ with expandable questions
- 🎨 **Modern Interface**: Clean, professional design matching BlueStock branding

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Context API** for state management

### Backend
- **Node.js** with Express.js
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

### Database
- **PostgreSQL** via Supabase
- **Row Level Security (RLS)** for data protection
- **Migrations** for database schema management

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account for database

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bluestock-ipo-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**

   Create a `.env` file in the root directory:
   ```env
   # Supabase Configuration
   VITE_SUPABASE_URL=your_supabase_url_here
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   SUPABASE_SERVICE_KEY=your_supabase_service_key_here

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production

   # Server Configuration
   PORT=3001
   ```

4. **Database Setup**

   - Create a new Supabase project
   - Copy your project URL and keys to the `.env` file
   - Run the migration file in your Supabase SQL editor:
     ```sql
     -- Copy and paste the contents of supabase/migrations/create_tables.sql
     ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start both the frontend (React) and backend (Express) servers concurrently:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## Project Structure

```
bluestock-ipo-platform/
├── src/                          # Frontend React application
│   ├── components/               # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── IPOCard.tsx
│   │   ├── AuthModal.tsx
│   │   └── FAQ.tsx
│   ├── contexts/                 # React Context providers
│   │   └── AuthContext.tsx
│   ├── App.tsx                   # Main application component
│   └── main.tsx                  # Application entry point
├── server/                       # Backend Express application
│   ├── config/                   # Database and configuration
│   │   └── supabase.js
│   ├── middleware/               # Express middleware
│   │   └── auth.js
│   ├── routes/                   # API route handlers
│   │   ├── auth.js
│   │   └── ipo.js
│   └── index.js                  # Server entry point
├── supabase/                     # Database migrations and schema
│   └── migrations/
│       └── create_tables.sql
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### IPOs
- `GET /api/ipo` - Get all IPOs
- `GET /api/ipo/:id` - Get single IPO
- `POST /api/ipo/:id/subscribe` - Subscribe to IPO (requires authentication)

### Health Check
- `GET /api/health` - API health status

## Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `name` (Text, Required)
- `email` (Text, Unique, Required)
- `password` (Text, Hashed, Required)
- `created_at` / `updated_at` (Timestamps)

### IPOs Table
- `id` (UUID, Primary Key)
- `company_name` (Text, Required)
- `symbol` (Text, Required)
- `price_range` (Text, Required)
- `open_date` (Date, Required)
- `issue_size` (Text, Required)
- `status` (Text, Default: 'Not Issued')
- `listing_gain` (Text, Default: 'Not Issued')
- Additional metadata fields

### IPO Subscriptions Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key to Users)
- `ipo_id` (UUID, Foreign Key to IPOs)
- `created_at` (Timestamp)

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Row Level Security**: Supabase RLS policies for data protection
- **CORS Configuration**: Proper cross-origin request handling
- **Input Validation**: Server-side validation for all endpoints

## Development

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run client` - Start only the frontend development server
- `npm run server` - Start only the backend development server
- `npm run build` - Build the frontend for production
- `npm run lint` - Run ESLint for code quality

### Adding New Features

1. **Frontend Components**: Add new React components in `src/components/`
2. **API Routes**: Add new API endpoints in `server/routes/`
3. **Database Changes**: Create new migration files in `supabase/migrations/`
4. **Authentication**: Use the `AuthContext` for user state management

## Deployment

### Frontend Deployment
The React frontend can be deployed to platforms like:
- Vercel
- Netlify
- GitHub Pages

### Backend Deployment
The Express backend can be deployed to:
- Heroku
- Railway
- DigitalOcean App Platform
- AWS EC2

### Database
Supabase provides:
- Hosted PostgreSQL
- Automatic backups
- Real-time subscriptions
- Built-in authentication (optional)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team
- Check the FAQ section in the application

---

Built with ❤️ using React, Node.js, and Supabase
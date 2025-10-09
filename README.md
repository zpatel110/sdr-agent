# SDR Agent

A Next.js application for Sales Development Representative (SDR) management with lead scoring, pipeline tracking, and messaging capabilities.

## Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed on your system

### Setup and Run

1. **Clone the repository and navigate to the project directory**
   ```bash
   git clone <repository-url>
   cd sdr-agent
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file and update the following variables:
   - `NEXTAUTH_SECRET`: Generate a secure secret key
   - `GOOGLE_CLIENT_ID`: Your Google OAuth client ID
   - `GOOGLE_CLIENT_SECRET`: Your Google OAuth client secret

3. **Start the application with Docker Compose**
   ```bash
   docker-compose up --build
   ```

4. **Run database migrations**
   ```bash
   docker-compose exec app npx prisma migrate dev --name init
   ```

5. **Access the application**
   - Open [http://localhost:3000](http://localhost:3000) in your browser
   - The application will be running with PostgreSQL database

### Docker Services

- **App**: Next.js application running on port 3000
- **Database**: PostgreSQL 15 running on port 5432
  - Database: `sdr_dev`
  - Username: `sdr`
  - Password: `sdrpass`

## Development Setup (Local)

If you prefer to run the application locally without Docker:

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Set up database
npx prisma migrate dev --name init

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


NOTE: In .env , please set XAI_API_KEY or Ensure XAI_API_KEY is exported/set in your environment variable.

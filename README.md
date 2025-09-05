# ContentSpark

AI-powered content creation platform that helps creators generate ideas, draft posts, and schedule content for maximum engagement.

## Features

- **AI Content Ideation**: Generate fresh content ideas based on keywords
- **AI Content Drafting**: Create initial drafts for various content types
- **Content Repurposing**: Transform content into multiple formats
- **Smart Scheduling**: Schedule posts across platforms at optimal times
- **Content Management**: Organize and manage all your content in one place

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Supabase (Auth + Database)
- **AI**: OpenAI API (via OpenRouter)
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd contentspark
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Fill in your API keys:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key
   - `VITE_OPENAI_API_KEY`: Your OpenAI API key

4. **Set up Supabase Database**
   
   Create the following tables in your Supabase project:

   ```sql
   -- Users table (handled by Supabase Auth)
   
   -- Content Items table
   CREATE TABLE content_items (
     content_item_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     title TEXT,
     body TEXT,
     type TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Scheduled Posts table
   CREATE TABLE scheduled_posts (
     scheduled_post_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     content_item_id UUID REFERENCES content_items(content_item_id) ON DELETE CASCADE,
     platform TEXT,
     scheduled_time TIMESTAMP WITH TIME ZONE,
     status TEXT DEFAULT 'scheduled',
     note TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE content_items ENABLE ROW LEVEL SECURITY;
   ALTER TABLE scheduled_posts ENABLE ROW LEVEL SECURITY;

   -- Create policies
   CREATE POLICY "Users can view own content" ON content_items FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can insert own content" ON content_items FOR INSERT WITH CHECK (auth.uid() = user_id);
   CREATE POLICY "Users can update own content" ON content_items FOR UPDATE USING (auth.uid() = user_id);
   CREATE POLICY "Users can delete own content" ON content_items FOR DELETE USING (auth.uid() = user_id);

   CREATE POLICY "Users can view own scheduled posts" ON scheduled_posts FOR SELECT USING (auth.uid() = (SELECT user_id FROM content_items WHERE content_items.content_item_id = scheduled_posts.content_item_id));
   CREATE POLICY "Users can insert own scheduled posts" ON scheduled_posts FOR INSERT WITH CHECK (auth.uid() = (SELECT user_id FROM content_items WHERE content_items.content_item_id = scheduled_posts.content_item_id));
   CREATE POLICY "Users can update own scheduled posts" ON scheduled_posts FOR UPDATE USING (auth.uid() = (SELECT user_id FROM content_items WHERE content_items.content_item_id = scheduled_posts.content_item_id));
   CREATE POLICY "Users can delete own scheduled posts" ON scheduled_posts FOR DELETE USING (auth.uid() = (SELECT user_id FROM content_items WHERE content_items.content_item_id = scheduled_posts.content_item_id));
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── AppShell.jsx  # Main app layout
├── lib/
│   ├── supabase.js   # Supabase client
│   └── openai.js     # OpenAI API functions
├── pages/            # Page components
├── stores/           # Zustand stores
└── App.jsx          # Main app component
```

## Key Features Implementation

### AI Content Generation
- Uses OpenAI API for idea generation and content drafting
- Supports multiple content types (social posts, blogs, emails)
- Content repurposing across different formats

### Content Management
- Supabase database for storing content and schedules
- Real-time updates and synchronization
- User authentication and authorization

### Scheduling System
- Visual calendar interface
- Platform-specific scheduling
- Time slot management

### Design System
- Custom Tailwind configuration
- Consistent spacing, colors, and typography
- Responsive mobile-first design

## Demo Credentials

For testing purposes, you can use:
- Email: demo@contentspark.com
- Password: demo123

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
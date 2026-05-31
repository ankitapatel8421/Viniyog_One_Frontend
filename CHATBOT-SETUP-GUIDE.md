# ViniyogOne AI Chatbot Setup Guide

## 🎯 Features Implemented

✅ Chatbot UI matching the exact design from the images
✅ Gemini AI integration for financial advice only
✅ Responsive design (mobile & desktop)
✅ Google indexing optimization with proper favicon
✅ Professional metadata and SEO setup

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

This will install the new `@google/generative-ai` package for Gemini integration.

### 2. Configure Gemini API Key

1. Get your Gemini API key from: https://makersuite.google.com/app/apikey
2. Create a `.env.local` file in the frontend directory:

```bash
cd frontend
copy .env.example .env.local
```

3. Edit `.env.local` and add your Gemini API key:

```
GEMINI_API_KEY=your_actual_gemini_api_key_here
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Run the Application

```bash
npm run dev
```

Visit http://localhost:3000 to see your website with the new AI chatbot!

## 🤖 Chatbot Features

### Financial-Only Responses
The chatbot is configured to ONLY answer financial questions. If users ask about:
- Sports, movies, general knowledge, coding, etc.

The bot will respond:
> "I am Viniyog AI, your financial companion. I'm here to guide you specifically on financial matters like investing, savings, budgeting, and wealth management. Please ask me about financial topics only! 💼📈"

### Quick Actions
The chatbot includes 4 quick action buttons:
- 📈 Market Trends
- 📊 Portfolio Review
- 📚 Learn Investing
- 🎯 Set Goals

### UI Design
- Matches the exact design from your images
- Purple/pink gradient theme
- Floating chat button with online indicator
- Smooth animations and transitions
- Fully responsive (mobile & desktop)

## 🌐 Google Indexing Improvements

### Favicon & Logo
- Using your CompanyLogo.png as the website icon
- Configured in multiple sizes for different devices
- Will appear in Google search results

### Metadata Enhancements
- Comprehensive SEO metadata
- Open Graph tags for social media sharing
- Twitter card integration
- Proper robots.txt for search engine crawling
- Sitemap support

### Vercel Icon Replacement
The Vercel icon has been replaced with your CompanyLogo.png across:
- Browser tabs
- Google search results
- Bookmarks
- Mobile home screen shortcuts
- Social media shares

## 📱 Responsive Design

### Desktop (md and above)
- Floating chat window in bottom-right corner
- Width: 450px, Height: 600px
- Rounded corners with shadow

### Mobile
- Full-screen chat experience
- Optimized touch targets
- Smaller text for better readability
- Hidden secondary buttons (paperclip, mic) for cleaner UI

## 🎨 Customization

### Changing Colors
Edit the gradient colors in `ViniyogChatbot.tsx`:
- `from-pink-500 to-purple-600` - Main gradient
- `bg-gray-900` - Background
- `bg-green-500` - Online indicator

### Modifying System Prompt
Edit the `FINANCIAL_SYSTEM_PROMPT` in `/app/api/chat/route.ts` to adjust:
- Bot personality
- Response style
- Topic restrictions
- Language preferences

## 🔒 Security Notes

- Never commit your `.env.local` file to Git
- Keep your Gemini API key private
- The API route is protected with error handling
- Input validation is implemented

## 📊 Testing the Chatbot

### Test Financial Questions:
- "What is a mutual fund?"
- "How should I start investing?"
- "Explain SIP to me"
- "What are the best investment options in India?"

### Test Non-Financial Questions (should be rejected):
- "Who won the cricket match?"
- "Tell me a joke"
- "What's the weather today?"

## 🚀 Deployment

### Environment Variables
Make sure to add `GEMINI_API_KEY` to your production environment:

**Vercel:**
1. Go to your project settings
2. Navigate to Environment Variables
3. Add: `GEMINI_API_KEY` = `your_key`

**Other platforms:**
Add the environment variable according to your platform's documentation.

## 📈 Next Steps

1. Test the chatbot thoroughly
2. Adjust the system prompt if needed
3. Monitor API usage in Google AI Studio
4. Consider adding chat history persistence
5. Add analytics to track user interactions

## 💡 Tips

- The chatbot appears on all pages automatically
- Users can close/open it at any time
- Messages are not persisted (refresh clears history)
- Consider adding rate limiting for production

## 🆘 Troubleshooting

### Chatbot not appearing?
- Check console for errors
- Verify the component is imported in layout.tsx
- Clear browser cache

### API errors?
- Verify GEMINI_API_KEY is set correctly
- Check API key permissions in Google AI Studio
- Review browser console for detailed error messages

### Styling issues?
- Ensure Tailwind CSS is properly configured
- Check for conflicting CSS
- Verify lucide-react icons are installed

---

Built with ❤️ for ViniyogOne

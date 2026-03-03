# StudyAI - AI Flashcard Generator

Transform your PDF textbooks and learning materials into interactive study content using Google's Gemini AI.

## Features

- 🧠 **Smart Flashcards** - Generate conceptual flashcards that test deep understanding
- 📝 **Interactive Quizzes** - Create multiple-choice questions with explanations  
- 📚 **Structured Notes** - Get organized summaries broken down by key topics
- 🔐 **Privacy-First** - Your API key is stored locally in your browser only
- ⚡ **Fast Processing** - Get results in 10-15 seconds using Gemini 2.5 Flash

## Getting Started

### Prerequisites

- Get your free Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
- Node.js 18+ and npm installed

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/ai-flashcard-generator.git
cd ai-flashcard-generator
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Usage

1. Enter your Gemini API key (starts with `AIza...`)
2. Upload a PDF file (up to 5MB)
3. Choose what to generate:
   - **Flashcards** - 5-10 question-answer pairs
   - **Quiz** - 5 multiple-choice questions with explanations
   - **Notes** - 3-5 structured study summaries

## Tech Stack

- **Frontend**: Next.js 16, TypeScript, Tailwind CSS
- **AI Integration**: Google Gemini 2.5 Flash API
- **PDF Processing**: Built-in PDF text extraction
- **State Management**: React hooks with localStorage persistence

## API Key Security

- Your Gemini API key is stored locally in your browser using localStorage
- The key is never sent to our servers except for AI generation requests
- You can clear your key at any time using the "Clear API key" button
- Free tier includes 15 requests/minute and 1M tokens/minute

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Google Gemini API for powerful AI capabilities
- Next.js team for the excellent framework
- Tailwind CSS for beautiful styling utilities

# Chronicle - Your Digital Journal

Chronicle is a modern and elegant digital journaling application, designed to provide a calm and focused writing experience. With a minimalist interface and powerful AI features, Chronicle helps you capture your thoughts, memories, and dreams with ease.

## 🚀 Features

- **📝 Simple Entry Writing**: A clean and spacious interface for distraction-free writing.
- **📅 Calendar Navigation**: Easily browse and find entries by date using an interactive calendar.
- **🧠 AI-Enhanced Search**: Search your entries using keywords. Our AI technology expands your search with synonyms and related concepts to ensure you always find what you're looking for.
- **✨ AI Entry Summarization**: Generate summaries of longer entries with a single click to quickly review your memories.
- **💻 Local Storage**: All your entries are securely stored in your browser's local storage, ensuring data privacy and availability.
- **📱 Responsive Design**: Enjoy a seamless experience on all devices, from desktops to mobile phones.

## 🛠️ Technologies

Chronicle is built using modern web technologies to provide a fast, reliable, and visually appealing experience.

- **Frontend**:
  - [Next.js](https://nextjs.org/) - A React framework for production applications.
  - [React](https://reactjs.org/) - A JavaScript library for building user interfaces.
  - [TypeScript](https://www.typescriptlang.org/) - A statically typed superset of JavaScript.
  - [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
  - [Shadcn/ui](https://ui.shadcn.com/) - A collection of re-usable components.
  - [Framer Motion](https://www.framer.com/motion/) - An animation library for React.

- **AI & Backend**:
  - [Genkit (Google AI)](https://firebase.google.com/docs/genkit) - A toolkit for developing AI-powered features.

- **Helper Libraries**:
  - `lucide-react` for icons.
  - `date-fns` for date manipulation.
  - `react-hook-form` for form management.
  - `uuid` for generating unique IDs.

## 🏁 Getting Started

To run the Chronicle application on your local machine, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/CodingWithAbii/Chronicle.git
    cd Chronicle
    ```

2.  **Install dependencies:**
    Using `npm` (or `yarn`, `pnpm`):
    ```bash
    npm install
    ```

3.  **Configure environment variables:**
    Create a `.env` file in the project root and add the necessary API keys for Genkit/Google AI.
    ```
    GEMINI_API_KEY=YOUR_API_KEY
    ```

4.  **Start the development server:**
    The application will run on `http://localhost:9002`.
    ```bash
    npm run dev
    ```

5.  **Open the application:**
    Open [http://localhost:9002](http://localhost:9002) in your browser and start writing!

## 🤝 Contributing

Contributions are always welcome! If you have ideas for new features or improvements, feel free to open an issue or submit a pull request.

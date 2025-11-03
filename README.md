# Project "BertSensei AI" - Client

This is the client-side of BertSensei AI, a web application built with React and Vite. The project currently functions as a robust Task Manager and is planned to evolve into a comprehensive, agentic AI-powered language teaching assistant.

## Vision

The long-term vision for this project is to create an intelligent language learning companion. The current task management features will serve as the foundation for a "learning goals" system, where users can track their progress. This will be expanded with AI-driven features such as:

-   **Conversational Practice:** Engage in dynamic, AI-moderated conversations.
-   **Personalized Learning Paths:** The AI will create and suggest tasks based on the user's proficiency and goals.
-   **Grammar and Vocabulary Assistance:** Real-time feedback and interactive exercises.

## Current Features (Task Manager)

-   **User Authentication:** Secure sign-up, sign-in, and sign-out functionality.
-   **Task CRUD:** Full capabilities to Create, Read, Update, and Delete tasks.
-   **Task Filtering & Sorting:** Easily filter tasks by status (Open, Done) and sort by priority, due date, and more.
-   **Responsive UI:** A clean and modern user interface built with Chakra UI.
-   **User Profiles:** Users can manage their profile information.
-   **Client-Side Routing:** Seamless navigation powered by React Router.

## Tech Stack

The client is built with a modern and efficient tech stack:

-   **Framework:** [React](https://reactjs.org/)
-   **Build Tool:** [Vite](https://vitejs.dev/)
-   **UI Library:** [Chakra UI](https://chakra-ui.com/)
-   **Routing:** [React Router](https://reactrouter.com/)
-   **Form Management:** [React Hook Form](https://react-hook-form.com/)
-   **Notifications:** [React Hot Toast](https://react-hot-toast.com/)
-   **State Management:** React Context API (`UserContext`)

## Getting Started

To get the client application running on your local machine, follow these steps.

### Prerequisites

-   Node.js (v18 or higher recommended)
-   npm, pnpm, or yarn

### Installation

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd <your-repository-folder>
    ```

2.  **Navigate to the client directory:**
    ```sh
    cd client
    ```

3.  **Install dependencies:**
    ```sh
    npm install
    ```

4.  **Set up environment variables:**
    Create a `.env` file in the `client` directory and add the URL for your backend API.

    ```env
    VITE_API_BASE_URL=http://127.0.0.1:8000/api
    ```

5.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Project Structure

The `src` directory is organized as follows:

-   `pages/`: Contains the main page components for each route (e.g., `Tasks.jsx`, `SingleTask.jsx`).
-   `components/`: Holds reusable components used across different pages (e.g., `NavBar.jsx`, `Pagination.jsx`).
-   `contexte/`: Manages global state, such as the `UserContext.jsx` for authentication.
-   `_skeletons/`: UI skeletons for displaying loading states, providing a better user experience.
-   `util.js`: Utility functions and shared constants, like the `API_BASE_URL`.
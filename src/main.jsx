import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import BlogProvider from "./context/blogs/BlogProvider.jsx";
import AuthProvider from "./context/auth/AuthProvider.jsx";
import ThemeProvider from "./context/theme/ThemeProvider.jsx";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
      <BlogProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </BlogProvider>
    </AuthProvider>
  </ThemeProvider>
);

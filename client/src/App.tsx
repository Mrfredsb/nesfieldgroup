import { ArrowUpRight } from "lucide-react";
import Home from "./pages/Home";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Home />
      <a className="floating-enquire" href="#contact" aria-label="Start a conversation">
        <span>Start a conversation</span>
        <ArrowUpRight size={16} strokeWidth={1.5} />
      </a>
    </>
  );
}

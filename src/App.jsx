import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6 mt-24 sm:mt-[72px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;

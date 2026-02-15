import { useState, useEffect } from "react";
import Footer from "./Footer";
import Loader from "./Loader";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <header>
        <h1>Yooo koala</h1>
      </header>
      <div className="space" />
      {isLoading ? (
        <Loader />
      ) : (
        <main>
          <div className="text-main">
            <h3>Welcome to the Koala App!</h3>
            <h4>Happy Valentines day here stil Xd</h4>
            <p>(No gonna lie I have no fucking idea what I'm doing :v)</p>
          </div>
        </main>
      )}

      <div className="space" />
      <Footer />
    </>
  );
}

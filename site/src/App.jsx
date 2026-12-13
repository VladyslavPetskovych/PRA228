import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/utils/header/header";
import Footer from "./components/utils/footer";
import Home from "./pages/home";
import Book from "./pages/book";
import Contacts from "./pages/contacts";
import ShortTermRent from "./pages/shortTermRent";
import ShortTermRentDetail from "./components/shortTermRent/ShortTermRentDetail";
import LongTermRent from "./pages/longTermRent";
import LongTermRentDetail from "./components/longTermRent/LongTermRentDetail";
import NotFound from "./pages/NotFound";
import TermsAndConditions from "./pages/termsAndConditions"; // ⬅️ ДОДАНО
import { Provider } from "react-redux";
import store from "./redux/store";
import ScrollToTop from "./components/utils/ScrollToTop";
import MetaPixelPageView from "./components/utils/MetaPixelPageView";
import { CHRISTMAS } from "./components/utils/christmas/season";
import Snowfall from "./components/utils/christmas/Snowfall";

// Плавна поява кожної нової сторінки
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-enter">
      <Routes location={location}>
        <Route path="/" element={<Home />} />

        <Route path="/short-term-rent" element={<ShortTermRent />} />
        <Route
          path="/short-term-rent/:id"
          element={<ShortTermRentDetail />}
        />

        <Route path="/long-term-rent" element={<LongTermRent />} />
        <Route
          path="/long-term-rent/:id"
          element={<LongTermRentDetail />}
        />

        <Route path="/book" element={<Book />} />

        <Route path="/contacts" element={<Contacts />} />

        {/* ⬇️ ТВОЯ НОВА СТОРІНКА */}
        <Route
          path="/terms-and-conditions"
          element={<TermsAndConditions />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <ScrollToTop />
        <MetaPixelPageView />
        <div className="bg-white font-sans flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
        {CHRISTMAS && <Snowfall />}
      </Router>
    </Provider>
  );
}

export default App;

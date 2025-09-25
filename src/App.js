import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import HeroSection from './pages/HeroSection';
import BookDetails from './pages/BookDetails';
import Books from './pages/Books';
import Contect from './pages/Contect';
import Categories from './pages/Categories';
import Success from './components/Success';
import Users from './components/Users';
import { StatsProvider } from './context/StatsContext';
import { CartProvider } from "./context/CartContext";
import FictionBooks from './pages/categoriesPages/FictionBooks';
import NonFictionBooks from './pages/categoriesPages/NonFictionBooks';
import ScienceBooks from './pages/categoriesPages/ScienceBooks';
import TechnologyBooks from './pages/categoriesPages/TechnologyBooks';
import Cart from "./pages/Cart";
import PurchaseHistory from "./pages/PurchaseHistory";
import PaymentPage from './pages/Paymentage';
import BookChatbot from './components/BookChatbot';

const App = () => {
  const [name, setName] = useState("Vishal Chaubey");
  console.log("My name is :",{name});
  return (
    <StatsProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/main-section" element={<HeroSection />} />
            <Route path="/book/:isbn" element={<BookDetails />} />
            <Route path="/books" element={<Books />} />
            <Route path="/contact" element={<Contect />} />
            <Route path="/cotegory" element={<Categories />} />
            <Route path="/success" element={<Success />} />1-
            <Route path="/users" element={<Users />} />
            <Route path='/fiction-books' element={<FictionBooks />} />
            <Route path='/non-fiction-books' element={<NonFictionBooks />} />
            <Route path='/science-books' element={<ScienceBooks />} />
            <Route path='/tech-books' element={<TechnologyBooks />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/history" element={<PurchaseHistory />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path='chat-bot' element={<BookChatbot/>}/>
          </Routes>
        </Router>
      </CartProvider>
    </StatsProvider>
  );
};

export default App;

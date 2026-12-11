import './App.css';
import Home from './components/Home';
import Categories from './components/Categories';
import OrderConfirmation from './components/OrderConfirmation';
import AboutContact from './components/AboutContact';

function App() {
  const path = window.location.pathname;

  if (path === '/categories.html') {
    return <Categories />;
  }

  if (path === '/order-confirmation.html') {
    return <OrderConfirmation />;
  }

  if (path === '/about-contact.html') { س
    return <AboutContact />;
  }

  return <Home />;
}

export default App;
import { AuthProvider } from "./context/AuthContext";
import { Routes, Route } from "react-router-dom";
import Admin from "./pages/Admin";
import Indian from "./indian/Indian";
import HomePageHero from "./HomPageHero";
import BurgerMenu from "./burger/BurgerMenu";
import Japanese from "./japanese/Japanese";
import Korean from "./Korean/Korean";
import Chinese from "./chinese/chinese";
import Pizza from "./Pizza/Pizza";
import Healthy from "./healthy/healthy";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BuyPage from "./pages/BuyPage";
import UserInfo from "./pages/userinfo";
import BrowseAll from "./pages/BrowseAll";
import HomePage from "./Homepage";
import Adminlogin from "./pages/Adminlogin";
import UserOrders from "./pages/UserOrders";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Navbar from "./pages/Navbar";

function App() {
  return (
    <AuthProvider>
      
      <Routes>
        <Route path="/" element={<HomePageHero/>} />

        {/* Category Pages */}
        <Route path="/indian" element={<Indian />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/buy" element={<BuyPage/>}/>
        <Route path="/healthy" element={<Healthy/>} />
        <Route path="/pizza" element={<Pizza/>} />
        <Route path="/burger" element={<BurgerMenu/>} />
        <Route path="/korean" element={<Korean/>} />
        <Route path="/chinese" element={<Chinese/>} />
        <Route path="/japanese" element={<Japanese/>} />
        <Route path="/user" element={<UserInfo/>}/>
        <Route path="/browse" element={<BrowseAll/>}/>
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/admin" element={<Admin />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<UserOrders/>}/>
        <Route path="/AdminL" element={<Adminlogin/>}/>
      </Routes>
    </AuthProvider>
  );
}

export default App;

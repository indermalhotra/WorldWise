import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import HomePage from "./Pages/HomePage";
import Product from "./Pages/Product";
import Pricing from "./Pages/Pricing";
import PageNotFound from "./Pages/PageNotFound";
import AppLayout from "./Pages/AppLayout";
import Login from "./Pages/Login";
import CityList from "./Component/CityList";
import CountryList from "./Component/CountryList";
import Form from "./Component/Form";
import City from "./Component/City";
import { CityProvider} from "./contexts/CityContext";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./Component/ProtectedRoute";

function App() {
  return (
    <CityProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="/product" element={<Product />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/app" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
              {/* CHILD ROUTES THAT HAS BEEN USED BY OUTLET IN APP LAYOUT */}
              <Route index element={<Navigate replace to="cities" />}></Route>
              {/* THIS IS INDEX ROUTE IF NO MATCHES FOUND IT WILL SHOW THIS BY DEFAULT */}
              <Route path="cities" element={<CityList />} />
              <Route path="cities/:id" element={<City />} />
              <Route path="country" element={<CountryList />} />
              <Route path="form" element={<Form />} />
            </Route>
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </CityProvider>
  );
}

export default App;

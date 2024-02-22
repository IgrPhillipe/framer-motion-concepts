import { Routes, Route, Outlet, BrowserRouter } from "react-router-dom";
import { MainLayout } from "@/components";
import { Home } from "@/pages";

const App = () => {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
};

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

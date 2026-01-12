import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

import Home from "./pages/Home";

const Catalog = () => (
  <h1 className="p-10 text-2xl font-semibold">Catalog Page</h1>
);

const NotFound = () => (
  <h1 className="p-10 text-2xl font-semibold">404 Not Found</h1>
);

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

      <Route
        path="/catalog"
        element={
          <MainLayout>
            <Catalog />
          </MainLayout>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

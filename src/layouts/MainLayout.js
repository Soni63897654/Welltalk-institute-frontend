import React from 'react';
import Header from '../components/Header/Header'; // ✅ Aapka original header safe hai
import Footer from '../components/Footer/Footer'; // ✅ Naya nested footer connect ho gaya
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    // 'd-flex flex-column min-vh-100' lagane se footer hamesha screen ke bottom par chipka rahega
    <div className="d-flex flex-column min-vh-100">
      
      {/* 1. Global Navigation Header sits at the very top */}
      <Header />
      
      {/* 2. Full-width wrapper for child routes */}
      {/* CHANGED: Removed 'container' and 'mt-3' so the Home slider can stretch 100vw edge-to-edge */}
      <main className="flex-grow-1 w-100">
        <Outlet />
      </main>

      {/* 3. Global Unified Footer sits at the very bottom */}
      <Footer />

    </div>
  );
}

export default MainLayout;
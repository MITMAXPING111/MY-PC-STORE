import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TopBar } from '@/components/layout/TopBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingContact } from '@/components/layout/FloatingContact';
import { HomePage } from '@/pages/HomePage';
import { useUserStore } from '@/store/user.store';
import { CategoryPage } from '@/pages/CategoryPage';
import { BuildPCPage } from '@/pages/BuildPCPage';
import { WishlistPage } from '@/pages/WishlistPage';
import { CartPage } from '@/pages/CartPage';
import { AccountPage } from '@/pages/AccountPage';
import { ArticlePage } from '@/pages/ArticlePage';
import { ArticlesByCategoryPage } from '@/pages/ArticlesByCategoryPage';
import { AllArticlesPage } from '@/pages/AllArticlesPage';
import { BrandPage } from '@/pages/BrandPage';


function App() {
  const checkAuth = useUserStore((state) => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (

    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <TopBar />
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/categories/:id" element={<CategoryPage />} />
            <Route path="/build-pc" element={<BuildPCPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/articles/:slug/:id" element={<ArticlePage />} />
            <Route path="/articles/category/:categoryName" element={<ArticlesByCategoryPage />} />
            <Route path="/articles" element={<AllArticlesPage />} />
            <Route path="/brands/:brandId" element={<BrandPage />} />
          </Routes>
        </main>

        <Footer />
        <FloatingContact />
      </div>
    </Router>

  );
}

export default App;


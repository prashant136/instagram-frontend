import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "../shared/layout/Layout";
import { HomePage } from "../features/feed/Homepage";
import { SearchPage } from "../features/search/SearchPage";
import { ProfilePage } from "../features/profile/ProfilePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/profile/:username" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


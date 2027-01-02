
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import AppLayout from "@/components/layout/AppLayout";

interface PlaceholderPageProps {
  title: string;
}

function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="space-y-2">
      <h1 className="font-display text-3xl font-bold text-heading">
        {title}
      </h1>

      <p className="text-muted-foreground">
        Halaman ini sedang dalam tahap pengembangan.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            index
            element={<PlaceholderPage title="Beranda" />}
          />

          <Route
            path="dashboard"
            element={<PlaceholderPage title="Dashboard" />}
          />

          <Route
            path="catalog"
            element={<PlaceholderPage title="Katalog Menu" />}
          />

          <Route
            path="planner"
            element={<PlaceholderPage title="Meal Planner" />}
          />

          <Route
            path="shopping-list"
            element={<PlaceholderPage title="Daftar Belanja" />}
          />

          <Route
            path="*"
            element={
              <PlaceholderPage title="Halaman Tidak Ditemukan" />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

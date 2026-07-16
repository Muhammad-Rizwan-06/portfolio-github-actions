import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./pages/Layout";
import Services from "./components/sections/Services";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Index />} />
            <Route path="about" element={<Index section="about" />} />
            <Route path="skills" element={<Index section="skills" />} />
            <Route path="services" element={<Services />} />
            <Route path="projects" element={<Index section="projects" />} />
            <Route path="experience" element={<Index section="experience" />} />
            <Route path="contact" element={<Index section="contact" />} />
          </Route>
          <Route path="/services" element={<Services />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;

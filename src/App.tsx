import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Projects from "@/pages/Projects";
import Calculator from "@/pages/Calculator";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import AdminLayout from "@/components/admin/AdminLayout";
import Dashboard from "@/pages/admin/Dashboard";
import Leads from "@/pages/admin/Leads";
import AdminContact from "@/pages/admin/Contact";
import AdminProjects from "@/pages/admin/Projects";
import AdminTestimonials from "@/pages/admin/Testimonials";
import AdminCertifications from "@/pages/admin/Certifications";
import AdminSettings from "@/pages/admin/Settings";
import { Provider } from "react-redux";
import { store } from "@/store";
// Auth and Leads providers will be replaced by Redux logic in components

function AdminRouter() {
  // Access control logic will be added back with Redux hooks in the components themselves or a protected route wrapper
  // For now, we render the layout
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin/dashboard" component={Dashboard} />
        <Route path="/admin/leads" component={Leads} />
        <Route path="/admin/contact" component={AdminContact} />
        <Route path="/admin/projects" component={AdminProjects} />
        <Route path="/admin/testimonials" component={AdminTestimonials} />
        <Route path="/admin/certifications" component={AdminCertifications} />
        <Route path="/admin/settings" component={AdminSettings} />
        <Route path="/admin/:page*" component={Dashboard} /> 
      </Switch>
    </AdminLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/projects" component={Projects} />
      <Route path="/calculator" component={Calculator} />
      <Route path="/about" component={About} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      {/* Auth routes handled via Modal */}
      <Route path="/admin/:rest*">
         <AdminRouter />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </Provider>
    </QueryClientProvider>
  );
}

export default App;

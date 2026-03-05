import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "@/layouts/AppLayout";
import {
  CreateProjectView,
  DashboardView,
  EditProjectView,
  ProjectDetailsView,
} from "@/views/index";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardView />} index />
          <Route path="/project/create" element={<CreateProjectView />} />
          <Route path="/project/:projectId" element={<ProjectDetailsView />} />
          <Route
            path="/project/:projectId/edit"
            element={<EditProjectView />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

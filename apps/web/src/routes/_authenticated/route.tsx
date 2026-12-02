import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireAuth } from "../../labs/auth-guard";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: requireAuth,

  component: () => <Outlet />,
});

import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { authClient } from "../../labs/auth-client";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();

  async function signout() {
    const { data, error } = await authClient.signOut();

    if (error) {
      console.error(error.message);
      return;
    }

    console.log(data);

    navigate({ to: "/login" });
  }

  return (
    <div>
      <button onClick={signout} className="bg-red-500 px-4 py-2 text-white">
        Sign out
      </button>
    </div>
  );
}

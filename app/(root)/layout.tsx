// app/dashboard/layout.tsx
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/actions/user.actions";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getCurrentUser();

  // Redirect to sign-in if not authenticated
  if (!user) {
    redirect("/sign-in");
  }

  return (
    <div className="dashboard-container">
      <header>
        <h1>Welcome, {user.name || user.email}</h1>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default DashboardLayout;

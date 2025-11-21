import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/actions/user.actions";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getCurrentUser();

  // Redirect to sign-in if not authenticated
  if (!user) {
    redirect("/sign-in");
  }

  return (
    <main className="flex h-screen">
      <Sidebar />
      <section className="flex h-full flex-1 flex-col">
        <Header />
        <div className="main-content">{children}</div>
      </section>
    </main>
  );
};

export default DashboardLayout;

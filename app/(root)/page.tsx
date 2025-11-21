import React from "react";
import { getCurrentUser } from "@/lib/actions/user.actions";

const Dashboard = async () => {
  const user = await getCurrentUser();
  return (
    <div className="dashboard-container p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">
          Welcome, {user.fullName || user.email}
        </h1>
        <p className="text-gray-500">Something something dito</p>
      </header>

      <main className="space-y-4">
        <section className="card rounded-md border p-4 shadow-sm">
          <h2 className="text-xl font-semibold">Uno</h2>
          <p className="text-gray-600">Awooga booga</p>
        </section>

        <section className="card rounded-md border p-4 shadow-sm">
          <h2 className="text-xl font-semibold">Dos</h2>
          <p className="text-gray-600">missubibi</p>
        </section>

        <section className="card rounded-md border p-4 shadow-sm">
          <h2 className="text-xl font-semibold">Tres</h2>
          <p className="text-gray-600">
            AND I DON&#39;T WANT THE WORLD TO SEE ME~
          </p>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;

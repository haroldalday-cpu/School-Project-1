import React from "react";
import Link from "next/link";

const Dashboard = () => {
  return (
    <div className="dashboard-container p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-500">Welcome to your dashboard</p>
      </header>

      <main className="space-y-4">
        <section className="card rounded-md border p-4 shadow-sm">
          <h2 className="text-xl font-semibold">Section 1</h2>
          <p className="text-gray-600">This is a placeholder section.</p>
        </section>

        <section className="card rounded-md border p-4 shadow-sm">
          <h2 className="text-xl font-semibold">Section 2</h2>
          <p className="text-gray-600">Add your content here.</p>
        </section>

        <section className="card rounded-md border p-4 shadow-sm">
          <h2 className="text-xl font-semibold">Section 3</h2>
          <p className="text-gray-600">More content can go here.</p>
        </section>
      </main>

      <footer className="mt-8 text-sm text-gray-400">
        <Link href="/sign-in" className="text-blue-500 hover:underline">
          Sign Out
        </Link>
      </footer>
    </div>
  );
};

export default Dashboard;

import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  title: string;
}

const Layout = ({ children, title }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold">{title}</h1>
        </div>
      </header>
      <main className="container mx-auto mt-4 p-4 flex-grow bg-white rounded shadow">
        {children}
      </main>
      <footer className="bg-gray-800 text-white p-4 mt-4 text-center">
        <p>&copy; {new Date().getFullYear()} Jamia University. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;

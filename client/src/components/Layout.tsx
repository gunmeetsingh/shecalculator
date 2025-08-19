import Navigation from './Navigation';
import Footer from './Footer';
import AdSenseSlot from './AdSenseSlot';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Header Ad */}
      <AdSenseSlot 
        slot="header" 
        className="bg-gray-100 dark:bg-gray-800 py-2"
      />
      
      <main className="flex-1">
        {children}
      </main>
      
      <Footer />
      
      {/* Sidebar Ad - Desktop only */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 w-72 hidden xl:block z-40">
        <AdSenseSlot slot="sidebar" />
      </div>
    </div>
  );
}

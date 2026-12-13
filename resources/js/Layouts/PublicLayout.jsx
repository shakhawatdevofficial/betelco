import TopNav from '../Components/Public/TopNav';
import Navbar from '../Components/Public/Navbar';
import Footer from '../Components/Public/Footer';

export default function PublicLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-white text-slate-900">
            <TopNav />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}

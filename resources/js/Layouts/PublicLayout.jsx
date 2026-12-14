import TopNav from '../Components/Public/TopNav';
import Navbar from '../Components/Public/Navbar';
import Footer from '../Components/Public/Footer';
import Preloader from '../Components/Common/Preloader';

export default function PublicLayout({ children, transparentHeader = false }) {
    return (
        <div className="min-h-screen flex flex-col bg-white text-slate-900">
            <Preloader />
            {!transparentHeader && <TopNav />}
            <Navbar transparent={transparentHeader} />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}

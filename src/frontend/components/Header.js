const Header = ({ view, setView }) => {
    return (
        <header className="bg-surface-container-lowest w-full z-40 sticky top-0 shadow-sm border-b border-surface-variant">
            <div className="max-w-[1280px] mx-auto flex justify-between items-center px-margin-desktop py-4 w-full">
                <div className="flex items-center gap-8">
                    <h1 
                        className="text-[#E23744] font-headline-xl text-headline-xl font-bold cursor-pointer"
                        onClick={() => setView("home")}
                    >
                        TasteFinder
                    </h1>
                    <nav className="hidden md:flex items-center gap-6">
                        <button 
                            className={`flex items-center gap-2 font-label-lg transition-colors ${view === "home" ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"}`}
                            onClick={() => setView("home")}
                        >
                            <span className="material-symbols-outlined icon-filled text-[20px]">explore</span>
                            <span>Discover</span>
                        </button>
                        <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label-lg">
                            <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                            <span>Matches</span>
                        </button>
                        <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label-lg">
                            <span className="material-symbols-outlined text-[20px]">bookmark</span>
                            <span>Saved</span>
                        </button>
                    </nav>
                </div>
                <div className="flex items-center gap-6 text-on-background">
                    <button className="hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="hover:text-primary transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined">account_circle</span>
                        <span className="hidden md:inline font-label-lg text-label-lg">Profile</span>
                    </button>
                </div>
            </div>
        </header>
    );
};
window.Header = Header;

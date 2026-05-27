const BottomNavBar = ({ view, setView }) => {
    return (
        <nav className="md:hidden bg-surface-container-lowest fixed bottom-0 w-full z-40 rounded-t-xl shadow-[0px_-4px_20px_0px_rgba(0,0,0,0.04)]">
            <div className="flex justify-around items-center px-4 py-3">
                <button 
                    className={`flex flex-col items-center justify-center rounded-full px-4 py-1 transition-all ${view === "home" ? "bg-primary-container text-on-primary-container" : "text-secondary"}`}
                    onClick={() => setView("home")}
                >
                    <span className="material-symbols-outlined icon-filled">explore</span>
                    <span className="font-label-sm text-label-sm mt-1">Discover</span>
                </button>
                <button className="flex flex-col items-center justify-center text-secondary px-4 py-1 rounded-full">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    <span className="font-label-sm text-label-sm mt-1">Matches</span>
                </button>
                <button className="flex flex-col items-center justify-center text-secondary px-4 py-1 rounded-full">
                    <span className="material-symbols-outlined">bookmark</span>
                    <span className="font-label-sm text-label-sm mt-1">Saved</span>
                </button>
                <button className="flex flex-col items-center justify-center text-secondary px-4 py-1 rounded-full">
                    <span className="material-symbols-outlined">person</span>
                    <span className="font-label-sm text-label-sm mt-1">Profile</span>
                </button>
            </div>
        </nav>
    );
};
window.BottomNavBar = BottomNavBar;

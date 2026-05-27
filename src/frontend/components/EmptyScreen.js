const EmptyScreen = ({ setView }) => {
    return (
        <section className="bg-surface-container-lowest rounded-xl p-stack-lg flex flex-col items-center justify-center text-center min-h-[400px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.04)] relative overflow-hidden group border border-surface-variant">
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#db313f 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
            <div className="w-24 h-24 bg-surface-container rounded-full flex items-center justify-center mb-stack-md z-10 group-hover:scale-105 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl text-tertiary">restaurant</span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-stack-sm z-10">No restaurants match</h2>
            <p className="font-body-md text-body-md text-secondary mb-stack-lg z-10 max-w-[280px]">
                We couldn't find any perfect matches for those specific tastes. Try relaxing your filters or exploring a different area.
            </p>
            <button 
                className="bg-primary text-on-primary font-label-lg text-label-lg rounded-[12px] px-6 py-3 font-bold hover:bg-primary-container transition-colors z-10"
                onClick={() => setView("home")}
            >
                Adjust filters
            </button>
        </section>
    );
};
window.EmptyScreen = EmptyScreen;

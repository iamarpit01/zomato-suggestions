const ResultsScreen = ({
    isFallback,
    aiSummary,
    candidates,
    location,
    cuisine,
    budget,
    minRating,
    selectedVibes,
    setView
}) => {
    const [showSearchDetails, setShowSearchDetails] = React.useState(false);

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* Fallback Banner Alert */}
            {isFallback && (
                <div className="bg-[#FFF4E5] border-l-4 border-[#FF9800] p-4 rounded-lg flex items-start gap-3 shadow-sm">
                    <span className="material-symbols-outlined text-[#FF9800] mt-0.5">warning</span>
                    <div>
                        <p className="font-label-lg text-label-lg text-[#663C00] font-bold">AI ranking unavailable</p>
                        <p className="font-label-sm text-label-sm text-[#804B00] mt-1">Showing top-rated matches instead based on general popularity.</p>
                    </div>
                </div>
            )}

            {/* AI Summary Banner */}
            <section className="bg-surface-bright rounded-xl p-6 border border-primary/20 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.02)] flex gap-4 items-center relative overflow-hidden w-full">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl pointer-events-none"></div>
                <div className="flex-shrink-0 bg-primary/10 p-3 rounded-full">
                    <span className="material-symbols-outlined text-primary text-[32px] icon-filled">auto_awesome</span>
                </div>
                <div>
                    <h3 className="font-headline-md text-headline-md text-on-surface mb-1">AI Recommendation Summary</h3>
                    <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                        {aiSummary}
                    </p>
                </div>
            </section>

            {/* Recommendation Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {candidates.map((resto, index) => {
                    // Match Score float
                    const matchScore = 100 - index * 4;
                    return (
                        <article key={resto.name} className="bg-surface-container-lowest rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col hover:shadow-lg transition-shadow border border-surface-variant/50">
                            <div className="relative w-full aspect-[16/10] bg-surface-variant">
                                {/* Dummy food image based on cuisine */}
                                <div className="w-full h-full bg-[#E5E2E1] flex items-center justify-center text-4xl text-on-surface-variant/20">
                                    🍳
                                </div>
                                {/* Rank Badge */}
                                <div className={`absolute top-4 left-4 ${index === 0 ? "bg-[#D4AF37]" : "bg-surface-variant/95 backdrop-blur-md"} text-white px-4 py-1.5 rounded-full flex items-center shadow-md`}>
                                    <span className={`font-label-lg text-label-lg font-bold ${index === 0 ? "text-white" : "text-on-surface"}`}>
                                        {index === 0 ? "#1 Match" : `#${index + 1}`}
                                    </span>
                                </div>
                                {/* Match score (only if not fallback) */}
                                {!isFallback && (
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-on-surface px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-md border border-white/50">
                                        <span className="material-symbols-outlined text-primary text-[18px] icon-filled">auto_awesome</span>
                                        <span className="font-label-sm text-label-sm font-bold">{matchScore}% Match</span>
                                    </div>
                                )}
                            </div>

                            <div className="p-6 flex flex-col gap-6 flex-grow">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="font-headline-lg text-headline-lg text-on-background leading-snug">{resto.name}</h2>
                                        <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1 mt-1">
                                            <span className="material-symbols-outlined text-[18px]">location_on</span>
                                            {resto.locality || resto.city}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1.5 bg-surface-container px-3 py-1.5 rounded-lg flex-shrink-0">
                                        <span className="font-label-lg text-label-lg font-bold text-on-surface text-lg">{resto.rating}</span>
                                        <span className="material-symbols-outlined text-[#F4B400] text-[20px] icon-filled">star</span>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="bg-surface-container-low border border-surface-variant px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant">
                                        ₹{resto.cost} for two
                                    </span>
                                    {resto.cuisines.split(",").map(c => (
                                        <span key={c} className="bg-surface-container-low border border-surface-variant px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant">
                                            {c.trim()}
                                        </span>
                                    ))}
                                </div>

                                {/* AI Explanation Block */}
                                <div className={`mt-auto rounded-xl p-4 flex gap-3 items-start border ${index === 0 ? "bg-primary/5 border-primary/10" : "bg-surface-container-low border-primary/10"}`}>
                                    <span className="material-symbols-outlined text-primary text-[24px] mt-0.5 icon-filled">auto_awesome</span>
                                    <p className="font-body-md text-body-md text-on-surface-variant">
                                        {resto.ai_reason}
                                    </p>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {/* Search parameters summary dropdown */}
            <div className="mt-4 bg-surface-container-low rounded-xl border border-surface-variant overflow-hidden max-w-2xl">
                <button 
                    className="w-full p-4 flex justify-between items-center bg-surface-container-lowest text-on-background hover:bg-surface-bright transition-colors"
                    onClick={() => setShowSearchDetails(!showSearchDetails)}
                >
                    <span className="font-label-lg text-label-lg font-semibold">Search details</span>
                    <span className="material-symbols-outlined text-on-surface-variant">{showSearchDetails ? "expand_less" : "expand_more"}</span>
                </button>
                {showSearchDetails && (
                    <div className="p-4 bg-surface-container-lowest border-t border-surface-variant">
                        <div className="flex flex-wrap gap-2">
                            <span className="bg-surface-variant px-3 py-1.5 rounded-md font-label-sm text-label-sm text-on-surface">Location: {location}</span>
                            <span className="bg-surface-variant px-3 py-1.5 rounded-md font-label-sm text-label-sm text-on-surface">Cuisine: {cuisine}</span>
                            <span className="bg-surface-variant px-3 py-1.5 rounded-md font-label-sm text-label-sm text-on-surface">Budget: {budget}</span>
                            <span className="bg-surface-variant px-3 py-1.5 rounded-md font-label-sm text-label-sm text-on-surface">Min Rating: {minRating}</span>
                            {selectedVibes.length > 0 && (
                                <span className="bg-surface-variant px-3 py-1.5 rounded-md font-label-sm text-label-sm text-on-surface">Vibes: {selectedVibes.join(", ")}</span>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Adjust filters button */}
            <div className="mt-4 flex justify-center">
                <button 
                    onClick={() => setView("home")}
                    className="bg-primary text-on-primary hover:bg-primary-container px-6 py-3 rounded-lg font-bold transition-all shadow-md active:scale-95"
                >
                    Adjust search options
                </button>
            </div>
        </div>
    );
};
window.ResultsScreen = ResultsScreen;

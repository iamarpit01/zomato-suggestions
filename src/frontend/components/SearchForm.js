const SearchForm = ({
    options,
    location,
    setLocation,
    budget,
    setBudget,
    cuisine,
    setCuisine,
    minRating,
    setMinRating,
    selectedVibes,
    setSelectedVibes,
    limit,
    setLimit,
    notes,
    setNotes,
    onSubmit
}) => {
    const vibeChips = ["Outdoor Seating", "Family-Friendly", "Pet-Friendly", "Live Music", "Drinks"];

    const toggleVibe = (vibe) => {
        setSelectedVibes(prev => 
            prev.includes(vibe) ? prev.filter(v => v !== vibe) : [...prev, vibe]
        );
    };

    return (
        <div>
            {/* Header Title */}
            <section className="text-center mb-stack-lg flex flex-col items-center">
                <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl text-on-background mb-2">
                    Find Your Perfect Bite
                </h1>
                <p className="font-body-lg text-body-lg text-secondary max-w-2xl mx-auto">
                    Personalized picks from real Zomato data — filtered by you, ranked by AI
                </p>
            </section>

            {/* Bento form card */}
            <section className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.04)] p-6 md:p-8 mb-stack-lg border border-surface-variant/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                
                <form className="grid grid-cols-1 md:grid-cols-2 gap-gutter relative z-10" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
                    
                    {/* Location Select Dropdown */}
                    <div className="flex flex-col gap-unit col-span-1 md:col-span-2">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor="location">Where are you looking?</label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">location_on</span>
                            <select 
                                className="w-full bg-[#F1F1F1] rounded-[12px] border-none py-3 pl-10 pr-10 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:bg-white transition-all appearance-none"
                                id="location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                required
                            >
                                {options.cities.length === 0 ? (
                                    <option value="Indiranagar">Indiranagar</option>
                                ) : (
                                    options.cities.map(c => <option key={c} value={c}>{c}</option>)
                                )}
                            </select>
                            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">expand_more</span>
                        </div>
                    </div>

                    {/* Budget radio list */}
                    <div className="flex flex-col gap-unit">
                        <label className="font-label-lg text-label-lg text-on-surface">Budget</label>
                        <div className="flex gap-2">
                            {["Low", "Medium", "High"].map(b => (
                                <label className="flex-1" key={b}>
                                    <input 
                                        className="peer sr-only" 
                                        name="budget" 
                                        type="radio" 
                                        value={b}
                                        checked={budget === b}
                                        onChange={() => setBudget(b)}
                                    />
                                    <div className="cursor-pointer text-center py-2 px-3 rounded-full border border-surface-variant bg-surface-container-lowest font-label-sm text-label-sm text-secondary peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-colors">
                                        {b === "Low" ? "₹ Low" : b === "Medium" ? "₹₹ Med" : "₹₹₹ High"}
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Cuisine select */}
                    <div className="flex flex-col gap-unit">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor="cuisine">Cuisine</label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">restaurant</span>
                            <select 
                                className="w-full bg-[#F1F1F1] rounded-[12px] border-none py-3 pl-10 pr-10 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:bg-white transition-all appearance-none"
                                id="cuisine"
                                value={cuisine}
                                onChange={(e) => setCuisine(e.target.value)}
                            >
                                {options.cuisines.length === 0 ? (
                                    <option value="Italian">Italian</option>
                                ) : (
                                    options.cuisines.map(cuis => <option key={cuis} value={cuis}>{cuis}</option>)
                                )}
                            </select>
                            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">expand_more</span>
                        </div>
                    </div>

                    {/* Rating slider */}
                    <div className="flex flex-col gap-unit col-span-1 md:col-span-2 mt-2">
                        <div className="flex justify-between items-center">
                            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="rating">Minimum Zomato Rating</label>
                            <span className="font-headline-md text-headline-md text-primary bg-primary/10 px-2 py-1 rounded-md" id="rating-val">{parseFloat(minRating).toFixed(1)}+</span>
                        </div>
                        <input 
                            className="w-full accent-primary h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer"
                            id="rating"
                            max="5.0"
                            min="0.0"
                            step="0.1"
                            type="range"
                            value={minRating}
                            onChange={(e) => setMinRating(parseFloat(e.target.value))}
                        />
                        <div className="flex justify-between text-xs text-secondary mt-1">
                            <span>0.0</span>
                            <span>5.0</span>
                        </div>
                    </div>

                    {/* Vibe Chips */}
                    <div className="flex flex-col gap-unit col-span-1 md:col-span-2 mt-2">
                        <label className="font-label-lg text-label-lg text-on-surface">Vibe & Extras (Quick tags)</label>
                        <div className="flex flex-wrap gap-2">
                            {vibeChips.map(tag => {
                                const isActive = selectedVibes.includes(tag);
                                return (
                                    <button 
                                        key={tag}
                                        type="button"
                                        onClick={() => toggleVibe(tag)}
                                        className={`px-4 py-2 rounded-full border transition-colors font-label-sm text-label-sm ${isActive ? "border-primary bg-primary text-white" : "border-surface-variant bg-surface-container-lowest text-secondary hover:bg-surface-variant"}`}
                                    >
                                        {tag}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Free-form preferences text */}
                    <div className="flex flex-col gap-unit col-span-1 md:col-span-2 mt-2">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor="custom-notes">Custom Preferences (AI Soft Constraints)</label>
                        <textarea 
                            className="w-full bg-[#F1F1F1] rounded-[12px] border-none py-3 px-4 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:bg-white transition-all placeholder:text-secondary-fixed-dim"
                            id="custom-notes"
                            rows="3"
                            placeholder="e.g. 'Looking for rooftop seating, quiet work tables, friendly service, or specific dishes...'"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>

                    {/* Limit selector */}
                    <div className="flex flex-col gap-unit col-span-1 md:col-span-2 mt-2">
                        <label className="font-label-lg text-label-lg text-on-surface">How many options do you want?</label>
                        <div className="flex gap-2">
                            {[3, 5, 10].map(n => (
                                <label className="flex-1" key={n}>
                                    <input 
                                        className="peer sr-only" 
                                        name="results" 
                                        type="radio" 
                                        value={n}
                                        checked={limit === n}
                                        onChange={() => setLimit(n)}
                                    />
                                    <div className="cursor-pointer text-center py-2 rounded-lg bg-[#F1F1F1] font-body-md text-body-md text-secondary peer-checked:bg-primary-container peer-checked:text-on-primary-container transition-colors">
                                        Top {n}
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Form Action */}
                    <div className="col-span-1 md:col-span-2 mt-stack-md pt-stack-sm border-t border-surface-variant/50">
                        <button 
                            className="w-full bg-primary hover:bg-primary-fixed-variant text-white font-headline-md text-headline-md rounded-[12px] py-4 flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
                            type="submit"
                        >
                            <span className="material-symbols-outlined icon-filled text-xl">auto_awesome</span>
                            Get Recommendations
                        </button>
                    </div>
                </form>
            </section>

            {/* Bottom Decoration */}
            <section className="flex flex-col items-center justify-center py-stack-md opacity-80">
                <div className="w-20 h-20 mb-4 rounded-full bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl text-primary">manage_search</span>
                </div>
                <p className="font-body-md text-body-md text-secondary text-center">Set your preferences and we'll find the best spots for you.</p>
            </section>
        </div>
    );
};
window.SearchForm = SearchForm;

import "./Toolbar.css";

function Toolbar({ filters, selectedCategory, onClick }) {
    return (
        <div className="toolbar">
            {filters.map((filter) => {
                const isActive = filter === selectedCategory;
                return (
                    <button
                        key={filter}
                        className={`toolbar-btn ${isActive ? "active" : ""}`}
                        onClick={(e) => {
                            e.preventDefault();
                            onClick(filter);
                        }}
                    >
                        {filter}
                    </button>
                );
            })}
        </div>
    );
}

export default Toolbar;
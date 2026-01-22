export const Gameheader = () => {
    return(
        <div className="game-header">
            
        <h1>MEMORY CARD GAMING</h1>
        <div className="stat">
            <div className="stat-item">
                <span className="stat-level">Score:</span>
                <span className="stat-val">0</span>
            </div>

            <div className="stat-item">
                <span className="stat-level">Moves:</span>
                <span className="stat-val">0</span>
            </div>

        </div>
        </div>
    )
}
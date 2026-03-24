type Props = {
    isRunning: boolean;
    onStart: () => void;
    onPause: () => void;
    onStep: () => void;
    onReset: () => void;
};

function ControlPanel({
    isRunning,
    onStart,
    onPause,
    onStep,
    onReset,
}: Props) {
    return (
        <div
            style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginBottom: 20,
            }}
        >
            <button onClick={onStart} disabled={isRunning}>
                Start
            </button>
            <button onClick={onPause} disabled={!isRunning}>
                Pause
            </button>
            <button onClick={onStep}>Step</button>
            <button onClick={onReset}>Reset</button>
        </div>
    );
}

export default ControlPanel;
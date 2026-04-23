import { BeatLoader } from "react-spinners";

const Loader = () => {
    return (
        <div className="animate-pulse" style={{ marginTop: "20px" }}>
            <BeatLoader size={12} color="var(--accent)" />
        </div>
    );
};

export default Loader;
import { SectionTitle } from "./common/title";

export const FindVehicles = () => {
  return (
    <div className="container">
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", top: 40, width: "100%" }}>
          <SectionTitle>Find vehicles near you</SectionTitle>
        </div>
        <img src="/map.png" style={{width: "100%", objectFit: "cover"}} alt="Map image" />
      </div>
    </div>
  );
};

import { createRoot } from "react-dom/client";
import PixelCard from "./PixelCard";

const groups = [
  [
    "Men's Group",
    "fa-person",
    "Men's life group are men only gatherings to pray, explore the Bible and share our lives together as Christians.",
    "First and third Mondays of each month evening",
    "Robert",
    "07957 813 360",
  ],
  [
    "Women's Group",
    "fa-person-dress",
    "Women's life groups are women only gatherings to pray, explore the Bible and share our lives together as Christians.",
    "First and third Mondays of each month (morning and evening)",
    "Cheryl",
    "07942 876 042",
  ],
];

createRoot(document.getElementById("groups-grid")).render(
  groups.map(([title, icon, text, when, name, phone]) => (
    <PixelCard
      key={title}
      colors={["#c4d600", "#1f4d2e"]}
      glowColor="#c4d600"
      shape="circle"
      origin="center"
      gap={20}
      pixelSize={5}
      speed={100}
      revealDuration={600}
      spotlight={0.8}
      glow={0.6}
      opacity={1}
      fade={0.7}
      trigger="always"
      radius={28}
      clickPulse={false}
      intro={false}
      theme="light"
    >
      <div style={{ padding: "2rem", textAlign: "left", color: "#333333" }}>
        <h3 className="text-2xl font-bold mb-4">
          <i
            className={`fa-solid ${icon} mr-2`}
            style={{ color: "#C4D600" }}
          ></i>
          {title}
        </h3>
        <p className="mb-4">{text}</p>
        <p>
          <strong>Meetings:</strong>
        </p>
        <p className="mb-6">{when}</p>
        <p>For more info ring {name} on</p>
        <p>
          <a
            href={`tel:${phone.replace(/ /g, "")}`}
            style={{ color: "#114734", fontWeight: 700 }}
          >
            {phone}
          </a>
        </p>
      </div>
    </PixelCard>
  )),
);

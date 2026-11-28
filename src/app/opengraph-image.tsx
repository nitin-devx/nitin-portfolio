import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f1f0e9",
          color: "#202921",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 26,
          }}
        >
          {profile.name.toUpperCase()} / DEV
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ fontSize: 76 }}>
            {profile.headline.firstLine}
          </div>

          <div
            style={{
              fontSize: 76,
              color: "#597459",
            }}
          >
            {profile.headline.secondLine}
          </div>

          <div
            style={{
              fontSize: 27,
              marginTop: 24,
            }}
          >
            {profile.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #c9cbc0",
            paddingTop: 24,
            fontSize: 20,
          }}
        >
          <span>{profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
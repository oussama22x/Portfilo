import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

export const alt = `${DATA.name} — ${DATA.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const stack = [
    "Next.js",
    "TypeScript",
    "Supabase / PostgreSQL",
    "Edge Functions",
    "Security Auditing",
  ];

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "64px",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.22), transparent 45%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              color: "#34d399",
              padding: "8px 18px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            1337 School (42 Network / UM6P) · {DATA.location}
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#a1a1aa",
              fontWeight: 600,
            }}
          >
            portfilo-oelboukh.vercel.app
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {DATA.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#34d399",
            }}
          >
            {DATA.role}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {stack.map((item) => (
            <div
              key={item}
              style={{
                border: "1px solid #27272a",
                backgroundColor: "#18181b",
                color: "#e4e4e7",
                padding: "10px 18px",
                borderRadius: "10px",
                fontSize: "20px",
                fontWeight: 500,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

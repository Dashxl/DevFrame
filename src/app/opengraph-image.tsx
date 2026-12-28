import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Sandro Ramírez — Full Stack & Mobile Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (...parts: string[]) => readFile(join(process.cwd(), "assets", ...parts));

// The first screen of the site as a card: the elevator, the name inside it, and Sandro in front.
export default async function Image() {
  const [semibold, display, elevator, figure] = await Promise.all([
    asset("fonts", "Archivo-SemiBold.ttf"),
    asset("fonts", "Archivo-Display.ttf"),
    asset("og-elevator.jpg"),
    asset("og-figure.png"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0e14", color: "#fff" }}>
        <img
          src={`data:image/jpeg;base64,${elevator.toString("base64")}`}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", inset: 0 }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 36,
            right: 36,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "Archivo Display",
            fontSize: 158,
            lineHeight: 1,
          }}
        >
          <span>SANDRO</span>
          <span>RAMÍREZ</span>
        </div>
        <img
          src={`data:image/png;base64,${figure.toString("base64")}`}
          alt=""
          width={478}
          height={530}
          style={{ position: "absolute", left: 260, bottom: 0 }}
        />
        <div
          style={{
            position: "absolute",
            left: 640,
            right: 36,
            bottom: 44,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            fontFamily: "Archivo",
            fontSize: 30,
            lineHeight: 1.25,
          }}
        >
          <span>Full Stack & Mobile Developer</span>
          <span style={{ color: "#9dd9ee" }}>Flutter, Next.js, Node.js</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: semibold, weight: 600, style: "normal" },
        { name: "Archivo Display", data: display, weight: 900, style: "normal" },
      ],
    }
  );
}

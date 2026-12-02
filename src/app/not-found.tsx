import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="bs">
      <body style={{ fontFamily: "system-ui", background: "#FDBE03", color: "#0F3B22", display: "grid", placeItems: "center", minHeight: "100svh", margin: 0 }}>
        <Link href="/bs" style={{ fontSize: 24, fontWeight: 700, color: "inherit" }}>
          albina — 404
        </Link>
      </body>
    </html>
  );
}

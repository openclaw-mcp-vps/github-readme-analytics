import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub README Analytics — Track & Optimize Your README",
  description:
    "Analyze README views, engagement metrics, and get optimization suggestions based on high-performing repos. Built for open source maintainers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="de56dab3-b58d-48e2-bccd-05f2d2a104b8"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

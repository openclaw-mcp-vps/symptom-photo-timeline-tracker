import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Symptom Photo Timeline Tracker",
  description: "Track health symptoms with photo timelines. Capture, visualize, and share your healing progress with your doctor."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="62ef81dd-a2e8-4298-a889-4cbf3926b2db"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}

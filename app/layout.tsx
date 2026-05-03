import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FeatureROI — Calculate ROI of Each Product Feature",
  description: "Track feature usage vs development cost to show ROI. Built for SaaS product managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="315003cd-aa6f-4f15-aa4e-c07f30740742"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "Secret of Happiness Trust Student Survey",
        template: "%s | Secret of Happiness Trust",
    },
    description: "Student registration and feedback survey for the Secret of Happiness Trust education program.",
    openGraph: {
        title: "Secret of Happiness Trust Student Survey",
        description: "Join our student community and share your feedback.",
        type: "website",
        locale: "en_US",
        siteName: "Secret of Happiness Trust",
    },
    twitter: {
        card: "summary_large_image",
        title: "Secret of Happiness Trust",
        description: "Student registration survey",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable}`}>
                {children}
            </body>
        </html>
    );
}

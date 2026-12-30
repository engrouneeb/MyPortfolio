import type { Metadata } from "next";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { UiProvider } from "@/components/UiProvider";
import Loader from "@/components/Loader";
import ProgressBar from "@/components/ProgressBar";
import Header from "@/components/Header";
import SideNav from "@/components/SideNav";
import PageTransition from "@/components/PageTransition";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} - ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
  keywords: ["Ouneeb Ur Rehman", "React Native developer", "Android developer", ".NET developer", "Angular developer", "full stack developer", "Islamabad", "Pakistan"],
  icons: { icon: asset("/images/profile.png") },
};

/** Colour theme: "classic" (dark grey + yellow) or "cobalt" (graphite + stone + cobalt blue).
 *  NEXT_PUBLIC_THEME picks the default; ?theme=cobalt or ?theme=classic in the URL overrides it
 *  and is remembered in this browser. */
const defaultTheme = process.env.NEXT_PUBLIC_THEME === "cobalt" ? "cobalt" : "classic";
const themeScript = `(function(){try{var q=new URLSearchParams(location.search).get("theme");if(q==="cobalt"||q==="classic")localStorage.setItem("theme",q);var t=localStorage.getItem("theme")||"${defaultTheme}";document.documentElement.classList.toggle("theme-cobalt",t==="cobalt")}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={defaultTheme === "cobalt" ? "theme-cobalt" : undefined} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {["plugins", "style", "dark-style", "color", "custom", "theme-cobalt"].map((f) => (
          <link key={f} rel="stylesheet" href={asset(`/css/${f}.css`)} />
        ))}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <UiProvider>
          <Loader />
          <div id="main">
            <ProgressBar />
            <Header />
            <SideNav />
            <div id="wrapper">
              <div className="content-holder">
                {children}
                <Footer />
              </div>
            </div>
            <div className="circle-bg">
              <div className="middle-circle"></div>
              <div className="big-circle"></div>
              <div className="small-circle"></div>
            </div>
            <Cursor />
            <PageTransition />
          </div>
        </UiProvider>
      </body>
    </html>
  );
}

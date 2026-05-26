import { DM_Serif_Display, Space_Grotesk, Unbounded, Bayon, Merriweather } from "next/font/google";
import localFont from "next/font/local"

export const unbounded = Unbounded({
    weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
    subsets: ["latin"],
    variable: "--font-unbounded"
});

export const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif-display",
  display: "swap",
});

export const idGrotesk = localFont({
  src: [
    {
      path: "../public/fonts/id-grotesk/IDGrotesk-Thin-BF652cb1b461e9c.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/id-grotesk/IDGrotesk-Light-BF652cb1b459bdf.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/id-grotesk/IDGrotesk-Book-BF652cb1b45dae8.ttf",
      weight: "350",
      style: "normal",
    },
    {
      path: "../public/fonts/id-grotesk/IDGrotesk-Regular-BF652cb1b4787d7.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/id-grotesk/IDGrotesk-Medium-BF652cb1b4765e1.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/id-grotesk/IDGrotesk-Semibold-BF652cb1b467d9d.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/id-grotesk/IDGrotesk-Bold-BF652cb1b4740d2.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-id-grotesk",
  display: "swap",
});
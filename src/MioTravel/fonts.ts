import { loadFont as loadBebasNeue } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// Pre-load both fonts so they are available during rendering.
// Montserrat is restricted to weights 400 & 700 + latin subset to keep
// network requests minimal. ignoreTooManyRequestsWarning suppresses the
// console noise that appears when more than ~30 requests are made.
export const { fontFamily: bebasNeue } = loadBebasNeue();
export const { fontFamily: montserrat } = loadMontserrat("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

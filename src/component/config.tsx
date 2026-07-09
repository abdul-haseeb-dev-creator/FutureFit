import { Dimensions, Platform } from "react-native";
import { horizontalScale, moderateScale, verticalScale } from "./Metrics";
// import { opacity } from "react-native-reanimated/lib/typescript/Colors";

export const base_url = "https://future-fit.co/ad/public/api/";
export const base_url1 = "https://future-fit.co/ad/public/";

export const width = Dimensions.get("window").width;
export const height = Dimensions.get("window").height;


export function maskEmail(email) {
  // Split the email into local part and domain
  const [localPart, domain] = email.split("@");

  // Mask all but the first and last characters of the local part
  const maskedLocal =  "*".repeat(localPart.length - 4) + localPart.charAt(localPart.length - 4) + localPart.charAt(localPart.length - 3) + localPart.charAt(localPart.length - 2) + localPart.charAt(localPart.length - 1);

  return `${maskedLocal}@${domain}`;
}
import { Redirect } from "expo-router";

/*
 * This is the entry point of the application.
 * It redirects users to the sign-in page when they access the root URL.
 */
export default function Index() {
  return <Redirect href="/(auth)/sign-in" />;
}

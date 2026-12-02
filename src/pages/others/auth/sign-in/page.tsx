import { PageMeta } from "@/components/shared/page-meta";
import SignIn from "./index";

export default function SignInPage() {
  return (
    <>
      <PageMeta
        title="Sign In | Vendor Management"
        description="Sign in to Vendor Management Admin Dashboard"
      />
      <SignIn />
    </>
  );
}

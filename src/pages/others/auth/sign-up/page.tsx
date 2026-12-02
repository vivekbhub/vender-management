import { PageMeta } from "@/components/shared/page-meta";
import SignUp from "./index";

export default function SignUpPage() {
  return (
    <>
      <PageMeta
        title="Sign Up | Vendor Management"
        description="Create an account for Vendor Management Admin Dashboard"
      />
      <SignUp />
    </>
  );
}

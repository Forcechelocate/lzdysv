// free signals: https://194-242-56-10.sslip.io/m/gh
import { AuthFrame } from "@/components/kivi/auth-frame";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <AuthFrame>{children}</AuthFrame>;
}

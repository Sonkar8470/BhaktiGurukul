import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { authService } from "@/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ForgotPinPanel from "./ForgotPinPanel";
import { toast } from "@/components/ui/sonner";

type GuardStage = "loading" | "login" | "otp" | "changePin" | "forgotPin" | "accessDenied";

const mobileRegex = /^\d{10}$/;
const pinRegex = /^\d{4}$/;
const otpRegex = /^\d{6}$/;
const changePinRegex = /^\d{4,6}$/;

const ADMIN_LOGIN_ENABLED = false;

const AdminAuthGate = ({ children }: { children: ReactNode }) => {
  const [stage, setStage] = useState<GuardStage>("loading");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  const [mobile, setMobile] = useState("");
  const [pin, setPin] = useState("");
  const [otp, setOtp] = useState("");
  const [oldPin, setOldPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [showOldPin, setShowOldPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [info, setInfo] = useState("");

  const isAllowed = stage === "loading" && !isBootstrapping;

  const panelTitle = useMemo(() => {
    if (stage === "otp") return "Verify Email OTP";
    if (stage === "changePin") return "Change PIN";
    if (stage === "forgotPin") return "Reset PIN";
    if (stage === "accessDenied") return "Access Denied";
    return "Super Admin Login";
  }, [stage]);

  const loadCurrentUser = async () => {
    try {
      const user = await authService.me();

      if (user.role !== "SUPER_ADMIN") {
        setStage("accessDenied");
        return;
      }

      setStage("loading");
    } catch {
      setStage("login");
    } finally {
      setIsBootstrapping(false);
    }
  };

  useEffect(() => {
    loadCurrentUser();
  }, []);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setInfo("");

    if (!mobileRegex.test(mobile)) {
      setError("Mobile must be exactly 10 digits.");
      return;
    }

    if (!pinRegex.test(pin)) {
      setError("PIN must be exactly 4 digits.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authService.login({ mobile, pin });
      setOldPin(pin);

      if (response.requires_email_otp) {
        toast.success("Login verified. Please complete OTP verification.");
        setStage("otp");
        return;
      }

      if (response.must_change_pin) {
        toast.success("Login successful. Please change your PIN.");
        setStage("changePin");
        return;
      }

      toast.success("Login successful.");
      setIsBootstrapping(true);
      await loadCurrentUser();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setInfo("");

    if (!otpRegex.test(otp)) {
      setError("OTP must be exactly 6 digits.");
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.verifyEmailOtp({ mobile, otp });
      toast.success("OTP verified. Continue to change PIN.");
      setStage("changePin");
    } catch (e) {
      setError(e instanceof Error ? e.message : "OTP verification failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setError("");
    setInfo("");
    setIsSubmitting(true);

    try {
      await authService.resendEmailOtp({ mobile });
      toast.success("OTP resent successfully.");
      setInfo("OTP resent successfully.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to resend OTP.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChangePin = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setInfo("");

    if (!changePinRegex.test(oldPin) || !changePinRegex.test(newPin)) {
      setError("Old PIN and New PIN must be 4 to 6 digits.");
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.changePin({ oldPin, newPin });
      toast.success("PIN changed successfully.");
      setIsBootstrapping(true);
      await loadCurrentUser();
    } catch (e) {
      setError(e instanceof Error ? e.message : "PIN change failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
    } finally {
      setStage("login");
      setError("");
      setPin("");
      setOtp("");
      setOldPin("");
      setNewPin("");
      setInfo("");
    }
  };

  if (isAllowed) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{panelTitle}</CardTitle>
          <CardDescription>
            {stage === "otp" && "Enter the 6-digit OTP sent to your registered email."}
            {stage === "changePin" && "Set a new PIN to continue to admin."}
            {stage === "forgotPin" && "Verify OTP and set a new PIN to login again."}
            {stage === "accessDenied" && "Only super admin can access this section."}
            {stage === "login" && "Sign in to continue to admin panel."}
            {(stage === "loading" || isBootstrapping) && "Checking your session..."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {(stage === "loading" || isBootstrapping) && (
            <div className="text-sm text-muted-foreground">Please wait...</div>
          )}

          {stage === "login" && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile</Label>
                <Input
                  id="mobile"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="9876543210"
                  inputMode="numeric"
                  maxLength={10}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pin">PIN</Label>
                <div className="relative">
                  <Input
                    id="pin"
                    type={showPin ? "text" : "password"}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="1234"
                    inputMode="numeric"
                    maxLength={4}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    aria-label={showPin ? "Hide PIN" : "Show PIN"}
                  >
                    {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Signing in..." : "Sign In"}
              </Button>
              <Button type="button" variant="link" onClick={() => setStage("forgotPin")} disabled={isSubmitting} className="w-full">
                Forgot PIN?
              </Button>
            </form>
          )}

          {stage === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">OTP</Label>
                <Input
                  id="otp"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  inputMode="numeric"
                  maxLength={6}
                  required
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Verifying..." : "Verify OTP"}
              </Button>
              <Button type="button" variant="outline" onClick={handleResendOtp} disabled={isSubmitting} className="w-full">
                Resend OTP
              </Button>
            </form>
          )}

          {stage === "changePin" && (
            <form onSubmit={handleChangePin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="oldPin">Old PIN</Label>
                <div className="relative">
                  <Input
                    id="oldPin"
                    type={showOldPin ? "text" : "password"}
                    value={oldPin}
                    onChange={(e) => setOldPin(e.target.value)}
                    placeholder="1234"
                    inputMode="numeric"
                    minLength={4}
                    maxLength={6}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowOldPin((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    aria-label={showOldPin ? "Hide old PIN" : "Show old PIN"}
                  >
                    {showOldPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPin">New PIN</Label>
                <div className="relative">
                  <Input
                    id="newPin"
                    type={showNewPin ? "text" : "password"}
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    placeholder="5678"
                    inputMode="numeric"
                    minLength={4}
                    maxLength={6}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPin((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    aria-label={showNewPin ? "Hide new PIN" : "Show new PIN"}
                  >
                    {showNewPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Updating..." : "Change PIN"}
              </Button>
            </form>
          )}

          {stage === "forgotPin" && (
            <ForgotPinPanel
              mobile={mobile}
              onMobileChange={setMobile}
              onBackToLogin={() => setStage("login")}
              onResetSuccess={() => {
                toast.success("PIN reset successful. Please login.");
                setStage("login");
                setPin("");
                setInfo("PIN reset successful. Please login.");
              }}
            />
          )}

          {stage === "accessDenied" && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Your account is authenticated but does not have super admin access.
              </p>
              <Button onClick={handleLogout} variant="outline" className="w-full">
                Logout
              </Button>
              <Button asChild className="w-full">
                <Link to="/">Go to Home</Link>
              </Button>
            </div>
          )}

          {error && <p className="text-sm text-destructive">{error}</p>}
          {info && !error && <p className="text-sm text-muted-foreground">{info}</p>}
        </CardContent>
      </Card>
    </div>
  );
};

const AdminRouteGuard = ({ children }: { children: ReactNode }) => {
  if (!ADMIN_LOGIN_ENABLED) {
    return <>{children}</>;
  }

  return <AdminAuthGate>{children}</AdminAuthGate>;
};

export default AdminRouteGuard;

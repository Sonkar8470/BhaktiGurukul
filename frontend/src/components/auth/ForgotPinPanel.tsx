import { FormEvent, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { authService } from "@/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/sonner";

const mobileRegex = /^\d{10}$/;
const otpRegex = /^\d{6}$/;
const changePinRegex = /^\d{4,6}$/;

interface ForgotPinPanelProps {
  mobile: string;
  onMobileChange: (value: string) => void;
  onBackToLogin: () => void;
  onResetSuccess: () => void;
}

type ForgotStep = "mobile" | "otp" | "newPin";

const ForgotPinPanel = ({ mobile, onMobileChange, onBackToLogin, onResetSuccess }: ForgotPinPanelProps) => {
  const [step, setStep] = useState<ForgotStep>("mobile");
  const [otp, setOtp] = useState("");
  const [newPin, setNewPin] = useState("");
  const [showNewPin, setShowNewPin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleSendOtp = async () => {
    setError("");
    setInfo("");

    if (!mobileRegex.test(mobile)) {
      setError("Mobile must be exactly 10 digits.");
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.forgotPin({ mobile });
      toast.success("OTP sent. Proceed to OTP verification.");
      setInfo("OTP sent to your registered email.");
      setStep("otp");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to send reset OTP.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtpStep = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setInfo("");

    if (!otpRegex.test(otp)) {
      setError("OTP must be exactly 6 digits.");
      return;
    }

    setStep("newPin");
    toast.success("OTP format verified. Set your new PIN.");
  };

  const handleResetPin = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setInfo("");

    if (!otpRegex.test(otp)) {
      setError("OTP must be exactly 6 digits.");
      return;
    }

    if (!changePinRegex.test(newPin)) {
      setError("New PIN must be 4 to 6 digits.");
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.resetPin({ mobile, otp, newPin });
      toast.success("PIN reset successful.");
      onResetSuccess();
    } catch (e) {
      setError(e instanceof Error ? e.message : "PIN reset failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {step === "mobile" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendOtp();
          }}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="resetMobile">Mobile</Label>
            <Input
              id="resetMobile"
              value={mobile}
              onChange={(e) => onMobileChange(e.target.value)}
              placeholder="9876543210"
              inputMode="numeric"
              maxLength={10}
              required
            />
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Sending OTP..." : "Continue"}
          </Button>
        </form>
      )}

      {step === "otp" && (
        <form onSubmit={handleVerifyOtpStep} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="resetOtp">OTP</Label>
            <Input
              id="resetOtp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              inputMode="numeric"
              maxLength={6}
              required
            />
          </div>
          <Button type="submit" className="w-full">
            Continue
          </Button>
          <Button type="button" variant="outline" onClick={handleSendOtp} disabled={isSubmitting} className="w-full">
            Resend OTP
          </Button>
        </form>
      )}

      {step === "newPin" && (
        <form onSubmit={handleResetPin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="resetNewPin">New PIN</Label>
            <div className="relative">
              <Input
                id="resetNewPin"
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
                aria-label={showNewPin ? "Hide reset PIN" : "Show reset PIN"}
              >
                {showNewPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Resetting..." : "Reset PIN"}
          </Button>
        </form>
      )}

      <div className="mt-1 flex items-center justify-between">
        <div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          {info && !error && <p className="text-sm text-muted-foreground">{info}</p>}
        </div>
        <button
          type="button"
          onClick={onBackToLogin}
          disabled={isSubmitting}
          className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 whitespace-nowrap"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPinPanel;

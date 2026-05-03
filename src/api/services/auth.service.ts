import { apiRequest } from "../request";

const MOBILE_REGEX = /^\d{10}$/;
const LOGIN_PIN_REGEX = /^\d{4}$/;
const OTP_REGEX = /^\d{6}$/;
const CHANGE_PIN_REGEX = /^\d{4,6}$/;

const assert = (condition: boolean, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

export interface LoginPayload {
  mobile: string;
  pin: string;
}

export interface VerifyEmailOtpPayload {
  mobile: string;
  otp: string;
}

export interface ForgotPinPayload {
  mobile: string;
}

export interface ResetPinPayload {
  mobile: string;
  otp: string;
  newPin: string;
}

export interface ChangePinPayload {
  oldPin: string;
  newPin: string;
}

export interface LoginResponse {
  requires_email_otp?: boolean;
  must_change_pin: boolean;
  message: string;
}

export interface MessageResponse {
  message: string;
}

export interface VerifyEmailOtpResponse {
  must_change_pin: true;
  message: string;
}

export interface ChangePinResponse {
  must_change_pin: boolean;
  message: string;
}

export interface AuthUser {
  id: string;
  email: string;
  mobile: string;
  name: string;
  role: string;
  avatar_url: string | null;
  email_verified: boolean;
  must_change_pin: boolean;
  failed_login_count: number;
  locked_until: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserSession {
  id: string;
  user_agent: string;
  ip_address: string;
  device_name: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface SessionsResponse {
  sessions: UserSession[];
}

export const authService = {
  login: (payload: LoginPayload) => {
    assert(MOBILE_REGEX.test(payload.mobile), "Mobile must be exactly 10 digits");
    assert(LOGIN_PIN_REGEX.test(payload.pin), "PIN must be exactly 4 digits");

    return apiRequest<LoginResponse>({
      method: "POST",
      url: "/login",
      data: payload,
    });
  },

  verifyEmailOtp: (payload: VerifyEmailOtpPayload) => {
    assert(MOBILE_REGEX.test(payload.mobile), "Mobile must be exactly 10 digits");
    assert(OTP_REGEX.test(payload.otp), "OTP must be exactly 6 digits");

    return apiRequest<VerifyEmailOtpResponse>({
      method: "POST",
      url: "/verify-email-otp",
      data: payload,
    });
  },

  resendEmailOtp: (payload: ForgotPinPayload) => {
    assert(MOBILE_REGEX.test(payload.mobile), "Mobile must be exactly 10 digits");

    return apiRequest<MessageResponse>({
      method: "POST",
      url: "/resend-email-otp",
      data: payload,
    });
  },

  forgotPin: (payload: ForgotPinPayload) => {
    assert(MOBILE_REGEX.test(payload.mobile), "Mobile must be exactly 10 digits");

    return apiRequest<MessageResponse>({
      method: "POST",
      url: "/forgot-pin",
      data: payload,
    });
  },

  resetPin: (payload: ResetPinPayload) => {
    assert(MOBILE_REGEX.test(payload.mobile), "Mobile must be exactly 10 digits");
    assert(OTP_REGEX.test(payload.otp), "OTP must be exactly 6 digits");
    assert(CHANGE_PIN_REGEX.test(payload.newPin), "New PIN must be 4 to 6 digits");

    return apiRequest<MessageResponse>({
      method: "POST",
      url: "/reset-pin",
      data: payload,
    });
  },

  refresh: () =>
    apiRequest<MessageResponse>({
      method: "POST",
      url: "/refresh",
    }),

  me: () =>
    apiRequest<AuthUser>({
      method: "GET",
      url: "/me",
      skipAuthRefresh: true,
    }),

  changePin: (payload: ChangePinPayload) => {
    assert(CHANGE_PIN_REGEX.test(payload.oldPin), "Old PIN must be 4 to 6 digits");
    assert(CHANGE_PIN_REGEX.test(payload.newPin), "New PIN must be 4 to 6 digits");

    return apiRequest<ChangePinResponse>({
      method: "PUT",
      url: "/change-pin",
      data: payload,
    });
  },

  logout: () =>
    apiRequest<MessageResponse>({
      method: "POST",
      url: "/logout",
    }),

  sessions: () =>
    apiRequest<SessionsResponse>({
      method: "GET",
      url: "/sessions",
    }),

  revokeSession: (sessionId: string) =>
    apiRequest<MessageResponse>({
      method: "DELETE",
      url: `/sessions/${sessionId}`,
    }),
};

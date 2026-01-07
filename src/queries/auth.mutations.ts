import { useMutation } from "@tanstack/react-query";

const API = "https://api.blueflurry.io";

export function useSendOTP() {
  return useMutation({
    mutationFn: async (email: string) => {
      const res = await fetch(`${API}/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw await res.json();
      const response = await res.json();
      if (!response.success) throw { message: response.message };
      return response;
    },
  });
}

export function useVerifyOTP() {
  return useMutation({
    mutationFn: async (payload: { email: string; otp: string }) => {
      const params = new URLSearchParams({
        email: payload.email,
        otp: payload.otp,
        purpose: "AUTH",
      });

      const res = await fetch(`${API}/auth/verify-otp?${params.toString()}`);

      if (!res.ok) throw await res.json();
      const response = await res.json();
      if (!response.success) throw { message: response.message };
      return response;
    },
  });
}

export function useUpdateUser() {
  return useMutation({
    mutationFn: async ({
      data,
      token,
      utm_source,
      utm_medium,
      utm_campaign,
    }: {
      data: any;
      token: string;
      utm_source?: string;
      utm_medium?: string;
      utm_campaign?: string;
    }) => {
      const params = new URLSearchParams();
      if (utm_source) params.append("utm_source", utm_source);
      if (utm_medium) params.append("utm_medium", utm_medium);
      if (utm_campaign) params.append("utm_campaign", utm_campaign);

      const queryString = params.toString();
      const url = `${API}/user/profile${queryString ? `?${queryString}` : ""}`;

      const res = await fetch(url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw await res.json();
      const response = await res.json();
      if (!response.success) throw { message: response.message };
      return response;
    },
  });
}

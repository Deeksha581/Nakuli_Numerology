import type {
  BusinessHouseResult,
  CompatibilityResult,
  GalleryMediaItem,
  LifePathItem,
  MobileNumerologyResult,
  NumerologyResult,
  PaymentReceipt,
  RashiNameResult,
  ServiceItem,
  SlotItem,
  VehicleNumerologyResult,
  VideoMediaItem,
} from '../types';

export interface ReviewItem {
  id: number;
  author_name: string;
  service_title: string;
  rating: number;
  comment: string;
  location: string;
  created_at: string;
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  getServices: () => request<{ services: ServiceItem[] }>('/api/services'),
  getLifePaths: () => request<{ lifePaths: LifePathItem[] }>('/api/life-paths'),
  getSlots: () => request<{ slots: SlotItem[] }>('/api/slots'),
  getReviews: () => request<{ reviews: ReviewItem[] }>('/api/reviews'),
  submitReview: (payload: { authorName: string; serviceTitle: string; rating: number; comment: string; location?: string }) =>
    request<{ id: number; success: boolean }>('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getMedia: () =>
    request<{ videos: VideoMediaItem[]; gallery: GalleryMediaItem[] }>('/api/media'),
  calculateNumerology: (payload: {
    fullName: string;
    dob: string;
    focusArea?: string;
    gender?: 'male' | 'female';
  }) =>
    request<{ result: NumerologyResult }>('/api/numerology/calculate', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  calculateMobileNumerology: (payload: { mobileNumber: string; dob?: string }) =>
    request<{ result: MobileNumerologyResult }>('/api/numerology/mobile', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  calculateVehicleNumerology: (payload: { vehicleNumber: string; dob?: string }) =>
    request<{ result: VehicleNumerologyResult }>('/api/numerology/vehicle', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  calculateRashiFromName: (payload: { name: string }) =>
    request<{ result: RashiNameResult }>('/api/numerology/rashi', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  calculateCompatibility: (payload: {
    person1Name: string;
    person1Dob: string;
    person2Name: string;
    person2Dob: string;
  }) =>
    request<{ result: CompatibilityResult }>('/api/numerology/compatibility', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  calculateBusinessOrHouse: (payload: {
    input: string;
    category: 'business' | 'brand' | 'house' | 'signature';
    dob?: string;
  }) =>
    request<{ result: BusinessHouseResult }>('/api/numerology/business', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  sendOtp: (phone: string) =>
    request<{ message: string; phone: string; expiresInSeconds: number; deliveryMode: string; demoOtp: string }>(
      '/api/otp/send',
      {
        method: 'POST',
        body: JSON.stringify({ phone }),
      }
    ),
  verifyOtp: (phone: string, code: string) =>
    request<{ verified: boolean; phone: string }>('/api/otp/verify', {
      method: 'POST',
      body: JSON.stringify({ phone, code }),
    }),
  submitEnquiry: (payload: {
    fullName: string;
    email: string;
    phone: string;
    otpVerified: boolean;
    serviceCategory: string;
    clientType: 'B2C' | 'B2B';
    dob?: string;
    queryMessage: string;
  }) =>
    request<{
      enquiry: { id: number; status: string; createdAt: string };
      notifications: {
        adminEmail: { recipient: string; sent: boolean; mode: string };
        adminSms: { recipient: string; sent: boolean; mode: string };
        clientEmail: { recipient: string | null; sent: boolean; mode: string };
        clientSms: { recipient: string | null; sent: boolean; mode: string };
      };
    }>('/api/enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  createPaymentOrder: (payload: {
    fullName: string;
    email: string;
    phone: string;
    dob?: string;
    serviceId: string;
    clientType: 'B2C' | 'B2B';
    slotDate: string;
    slotTime: string;
    gateway: 'razorpay' | 'cashfree' | 'paypal' | 'hardship_waiver';
    notes?: string;
  }) =>
    request<{
      booking: {
        id: number;
        referenceCode: string;
        serviceTitle: string;
        slotDate: string;
        slotTime: string;
        amount: number;
        currency: string;
        gateway: string;
        orderId: string;
        paymentStatus: string;
      };
      notifications?: {
        adminEmail: { recipient: string; sent: boolean; mode: string };
        adminSms: { recipient: string; sent: boolean; mode: string };
        clientEmail: { recipient: string | null; sent: boolean; mode: string };
        clientSms: { recipient: string | null; sent: boolean; mode: string };
      };
    }>('/api/payments/create-order', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  verifyPayment: (orderId: string, simulatedMethod: string) =>
    request<{
      verified: boolean;
      receipt: PaymentReceipt;
      notifications: {
        adminEmail: { recipient: string; sent: boolean; mode: string };
        adminSms: { recipient: string; sent: boolean; mode: string };
        clientEmail: { recipient: string | null; sent: boolean; mode: string };
        clientSms: { recipient: string | null; sent: boolean; mode: string };
      };
    }>('/api/payments/verify', {
      method: 'POST',
      body: JSON.stringify({ orderId, simulatedMethod }),
    }),
  logChatSession: (payload: {
    challenge: string;
    solution: string;
    serviceArea: string;
    selectedSlot?: string;
  }) =>
    request<{ id: number }>('/api/chat/session', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getAdminDashboard: (adminKey: string) =>
    request<{
      stats: {
        totalEnquiries: number;
        totalBookings: number;
        paidBookings: number;
        notificationsSent: number;
        chatInteractions: number;
      };
      enquiries: Array<Record<string, unknown>>;
      bookings: Array<Record<string, unknown>>;
      notifications: Array<Record<string, unknown>>;
      chatSessions: Array<Record<string, unknown>>;
      settings: Record<string, string>;
    }>('/api/admin/dashboard', {
      headers: { 'x-admin-key': adminKey },
    }),
  saveAdminSettings: (adminKey: string, settings: Record<string, string>) =>
    request<{ success: boolean; message: string }>('/api/admin/settings', {
      method: 'POST',
      headers: { 'x-admin-key': adminKey },
      body: JSON.stringify(settings),
    }),
  testAdminEmail: (adminKey: string, toEmail: string) =>
    request<{ sent: boolean; mode: string; error?: string }>('/api/admin/test-email', {
      method: 'POST',
      headers: { 'x-admin-key': adminKey },
      body: JSON.stringify({ toEmail }),
    }),
  updateEnquiryStatus: (adminKey: string, id: number, status: string) =>
    request<{ updated: boolean }>(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: { 'x-admin-key': adminKey },
      body: JSON.stringify({ status }),
    }),
};

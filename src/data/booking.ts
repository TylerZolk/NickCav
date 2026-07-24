export interface BookingInfo {
  bookingEmail: string;
  managementEmail: string;
  managementName?: string;
  pressKitUrl: string;
  pressKitLabel: string;
}

// Placeholder contact info — replace with real booking/management details.
export const booking: BookingInfo = {
  bookingEmail: "book@cavmusic.com",
  managementEmail: "management@cavmusic.com",
  pressKitUrl: "https://drive.google.com/drive/folders/1sgLve6z1TFOnJGmCZA8N-BPyxTYRkcBO",
  pressKitLabel: "PRESS KIT",
};

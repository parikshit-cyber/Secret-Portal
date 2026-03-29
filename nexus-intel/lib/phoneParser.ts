export interface PhoneRecord {
  id: string;
  name: string;
  fname: string;
  mobile: string;
  alt: string;
  email: string;
  address: string[];
  circle: string;
  raw: Record<string, unknown>;
}

export function parsePhoneResponse(data: Record<string, unknown>[]): PhoneRecord[] {
  if (!Array.isArray(data)) return [];

  return data.map((record, index) => {
    const addressRaw = String(record.address || "");
    const addressParts = addressRaw
      .split("!")
      .map((s) => s.trim())
      .filter((s) => s && s !== "0" && s.toLowerCase() !== "g");

    return {
      id: String(record.id || index + 1),
      name: String(record.name || "N/A"),
      fname: String(record.fname || "N/A"),
      mobile: String(record.mobile || "N/A"),
      alt: String(record.alt || "N/A"),
      email: record.email ? String(record.email) : "Not found",
      address: addressParts.length > 0 ? addressParts : ["Not available"],
      circle: String(record.circle || "Unknown"),
      raw: record,
    };
  });
}

/** Sanitise a user-typed phone string before sending to the API. */
export function parsePhoneInput(raw: string): string {
  return raw.replace(/[^\d+]/g, "");
}

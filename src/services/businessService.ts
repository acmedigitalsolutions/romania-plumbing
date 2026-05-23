/**
 * Business Service
 * Fetches business data from the backend API using the URL slug
 */

export interface Business {
  _id: string;
  name: string;
  slug: string;
  phone: string;
  phoneRaw?: string;
  whatsapp?: string;
  email: string;
  city: string;
  state: string;
  address: string;
  heroTitle: string;
  tagline: string;
  tagline2?: string;
  shortName?: string;
  founderName?: string;
  yearFounded?: number;
  services: string[];
  serviceAreas: string[];
  certifications?: string;
  isActive: boolean;
}

export async function fetchBusiness(): Promise<{ success: boolean; data: Business | null }> {
  try {
    // Extract slug from URL pathname
    const slug = window.location.pathname
      .split("/")
      .filter(Boolean)[0];

    if (!slug) {
      console.warn("No business slug found in URL pathname");
      return { success: false, data: null };
    }

    const response = await fetch(
      `https://twgklvq468.execute-api.eu-west-1.amazonaws.com/test/api/businesses/${slug}`
    );

    if (!response.ok) {
      console.error(`Failed to fetch business: ${response.status} ${response.statusText}`);
      return { success: false, data: null };
    }
    console.log("Business data fetched successfully");

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching business:", error);
    return { success: false, data: null };
  }
}

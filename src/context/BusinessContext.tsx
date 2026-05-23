import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { fetchBusiness, Business } from "../services/businessService";

interface BusinessContextType {
  business: Business | null;
  loading: boolean;
  error: string | null;
}

export const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadBusiness() {
      setLoading(true);
      setError(null);
      
      const result = await fetchBusiness();
      
      if (result.success && result.data) {
        setBusiness(result.data);
      } else {
        setError("Failed to load business data");
        setBusiness(null);
      }
      
      setLoading(false);
    }

    loadBusiness();
  }, []);

  return (
    <BusinessContext.Provider value={{ business, loading, error }}>
      {children}
    </BusinessContext.Provider>
  );
}

import { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';

export interface Response {
  id: string;
  seller_name: string;
  price: number;
  offer_id: string;
  seller_telegram_id?: string;
}

export interface Offer {
  id: string;
  productId: number;
  productTitle: string;
  customerName: string;
  budget: number;
  days: number;
  responses: Response[];
  acceptedResponseId?: string;
}

interface OffersContextType {
  offers: Offer[];
  addOffer: (offer: any) => Promise<void>;
  addResponse: (offerId: string, response: any) => Promise<void>;
  acceptResponse: (offerId: string, responseId: string) => Promise<void>;
  deleteResponse: (responseId: string) => Promise<void>;
  deleteOffer: (offerId: string) => Promise<void>; // <--- Новая функция
  refreshOffers: () => Promise<void>;
}

const OffersContext = createContext<OffersContextType | undefined>(undefined);

const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api';

export function OffersProvider({ children }: { children: ReactNode }) {
  const [offers, setOffers] = useState<Offer[]>([]);

  const refreshOffers = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/offers`);
      const data = await res.json();
      setOffers(data);
    } catch (error) {
      console.error('Ошибка при загрузке офферов:', error);
    }
  }, []);

  useEffect(() => {
    refreshOffers();
  }, [refreshOffers]);

  const addOffer = async (offerData: any) => {
    try {
      await fetch(`${API_URL}/offers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(offerData),
      });
      await refreshOffers();
    } catch (error) {
      console.error('Ошибка при создании оффера:', error);
    }
  };

  const addResponse = async (offerId: string, responseData: any) => {
    try {
      await fetch(`${API_URL}/offers/${offerId}/responses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(responseData),
      });
      await refreshOffers();
    } catch (error) {
      console.error('Ошибка при ответе на оффер:', error);
    }
  };

  const acceptResponse = async (offerId: string, responseId: string) => {
    try {
      await fetch(`${API_URL}/offers/${offerId}/accept`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ responseId }),
      });
      await refreshOffers();
    } catch (error) {
      console.error('Ошибка при принятии ответа:', error);
    }
  };

  const deleteResponse = async (responseId: string) => {
    try {
      await fetch(`${API_URL}/responses/${responseId}`, {
        method: 'DELETE',
      });
      await refreshOffers();
    } catch (error) {
      console.error('Ошибка при удалении ответа:', error);
    }
  };

  // Функция удаления заявки
  const deleteOffer = async (offerId: string) => {
    try {
      await fetch(`${API_URL}/offers/${offerId}`, {
        method: 'DELETE',
      });
      await refreshOffers();
    } catch (error) {
      console.error('Ошибка при удалении заявки:', error);
    }
  };

  return (
    <OffersContext.Provider value={{ offers, addOffer, addResponse, acceptResponse, deleteResponse, deleteOffer, refreshOffers }}>
      {children}
    </OffersContext.Provider>
  );
}

export function useOffers() {
  const context = useContext(OffersContext);
  if (!context) throw new Error('useOffers must be used within an OffersProvider');
  return context;
}
export interface ApiConfig {
  GOOGLE_PLACES: {
    url: string;
    key: string;
  };
  RENTCAST: {
    url: string;
    key: string;
  };
  MAKE_WEBHOOK: string;
  WHATSAPP: {
    number: string;
  };
}

export const API_CONFIG: ApiConfig = {
  GOOGLE_PLACES: {
    url: 'https://maps.googleapis.com/maps/api/place',
    key: (import.meta.env.VITE_GOOGLE_PLACES_API_KEY as string) ?? '',
  },
  RENTCAST: {
    url: 'https://api.rentcast.io/v1',
    key: (import.meta.env.VITE_RENTCAST_API_KEY as string) ?? '',
  },
  MAKE_WEBHOOK: (import.meta.env.VITE_MAKE_WEBHOOK_URL as string) ?? '',
  WHATSAPP: {
    number: (import.meta.env.VITE_WHATSAPP_NUMBER as string) ?? '',
  },
};
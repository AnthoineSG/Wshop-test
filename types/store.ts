export type Store = {
  id: string;
  name: string;
  hours: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
};

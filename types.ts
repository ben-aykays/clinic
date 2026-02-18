
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  target: string;
}

export interface Therapist {
  id: string;
  name: string;
  qualification: string;
  specialty: string;
  bio: string;
  image: string;
}

export interface MetaData {
  title: string;
  description: string;
  keywords: string;
}

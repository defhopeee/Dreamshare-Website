// Movie types from TMDB API
export interface Movie {
  id: number;
  title: string;
  overview: string;
  backdrop_path: string | null;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
}

export interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

// Celebrity/Person types from TMDB API
export interface Person {
  id: number;
  name: string;
  profile_path: string | null;
  known_for_department: string;
  known_for: Array<{
    title?: string;
    name?: string;
    media_type: string;
  }>;
  popularity: number;
}

export interface PeopleResponse {
  page: number;
  results: Person[];
  total_pages: number;
  total_results: number;
}

// Component prop types
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

export interface MovieCardProps {
  movie: Movie;
  stepNumber: number;
}

export interface PartnerCardProps {
  person: Person;
  iconType?: 'music' | 'camera' | 'plane' | 'heart';
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

import { MoviesResponse, PeopleResponse } from '@/types';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || '';
const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE || 'https://image.tmdb.org/t/p/w500';

/**
 * Fetch popular movies from TMDB
 * @param page - Page number for pagination (default: 1)
 * @returns Promise with movies response
 */
export async function getPopularMovies(page: number = 1): Promise<MoviesResponse> {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}&language=en-US`,
      { next: { revalidate: 3600 } } // Revalidate every hour
    );
    
    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    throw error;
  }
}

/**
 * Fetch popular people/celebrities from TMDB
 * @param page - Page number for pagination (default: 1)
 * @returns Promise with people response
 */
export async function getPopularPeople(page: number = 1): Promise<PeopleResponse> {
  try {
    const response = await fetch(
      `${BASE_URL}/person/popular?api_key=${API_KEY}&page=${page}&language=en-US`,
      { next: { revalidate: 3600 } }
    );
    
    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching popular people:', error);
    throw error;
  }
}

/**
 * Get full image URL from TMDB path
 * @param path - Image path from TMDB
 * @param size - Image size (default: w500)
 * @returns Full image URL or placeholder
 */
export function getImageUrl(path: string | null, size: string = 'w500'): string {
  if (!path) {
    return '/images/placeholder.jpg';
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

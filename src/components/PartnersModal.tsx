'use client';

import { useState } from 'react';
import Modal from './Modal';
import PartnerCard from './PartnerCard';
import Button from './Button';
import { Person } from '@/types';
import { getPopularPeople } from '@/services/tmdb';
import { trackLoadMore } from '@/lib/gtm';
import styles from './PartnersModal.module.css';

interface PartnersModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPartners: Person[];
}

/**
 * Modal showing all partners with load more functionality
 */
export default function PartnersModal({ isOpen, onClose, initialPartners }: PartnersModalProps) {
  const [partners, setPartners] = useState<Person[]>(initialPartners);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  const iconTypes: Array<'music' | 'camera' | 'plane' | 'heart'> = ['music', 'camera', 'plane', 'heart'];
  
  const handleLoadMore = async () => {
    try {
      setLoading(true);
      const nextPage = page + 1;
      const response = await getPopularPeople(nextPage);
      
      setPartners(prev => [...prev, ...response.results]);
      setPage(nextPage);
      setHasMore(nextPage < response.total_pages);
      
      trackLoadMore('partners_modal', nextPage);
    } catch (error) {
      console.error('Error loading more partners:', error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="All Partners">
      <div className={styles.grid}>
        {partners.map((partner, index) => (
          <PartnerCard 
            key={partner.id} 
            person={partner}
            iconType={iconTypes[index % iconTypes.length]}
          />
        ))}
      </div>
      
      {hasMore && (
        <div className={styles.loadMoreContainer}>
          <Button 
            variant="outline" 
            onClick={handleLoadMore}
            className={styles.loadMoreBtn}
          >
            {loading ? (
              <>
                <span className="loading" />
                <span style={{ marginLeft: '8px' }}>Loading...</span>
              </>
            ) : (
              'Load more partners'
            )}
          </Button>
        </div>
      )}
    </Modal>
  );
}

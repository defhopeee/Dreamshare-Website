'use client';

import { useState, useEffect } from 'react';
import PartnerCard from './PartnerCard';
import PartnersModal from './PartnersModal';
import Button from './Button';
import { Person } from '@/types';
import { getPopularPeople } from '@/services/tmdb';
import { trackButtonClick } from '@/lib/gtm';
import styles from './MeetPartner.module.css';

/**
 * "Meet a Partner" section displaying popular celebrities
 */
export default function MeetPartner() {
  const [partners, setPartners] = useState<Person[]>([]);
  const [allPartners, setAllPartners] = useState<Person[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Icon types to cycle through
  const iconTypes: Array<'music' | 'camera' | 'plane' | 'heart'> = ['music', 'camera', 'plane', 'heart'];
  
  // Fetch initial partners
  useEffect(() => {
    fetchPartners();
  }, []);
  
  const fetchPartners = async () => {
    try {
      setLoading(true);
      const response = await getPopularPeople(1);
      
      // Show first 4 partners in main section
      setPartners(response.results.slice(0, 4));
      
      // Store all partners for modal
      setAllPartners(response.results);
    } catch (error) {
      console.error('Error fetching partners:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleOpenModal = () => {
    setModalOpen(true);
    trackButtonClick('see_other_partners', 'meet_partner');
  };
  
  if (loading && partners.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <p className="text-center">Loading partners...</p>
        </div>
      </section>
    );
  }
  
  return (
    <>
      <section className={`section ${styles.section}`}>
        <div className="container">
          <h2 className="section-title">
            Meet a partner for your best holiday
          </h2>
          
          <div className={styles.grid}>
            {partners.map((partner, index) => (
              <PartnerCard 
                key={partner.id} 
                person={partner}
                iconType={iconTypes[index % iconTypes.length]}
              />
            ))}
          </div>
          
          <div className={styles.buttonContainer}>
            <Button 
              variant="outline" 
              onClick={handleOpenModal}
            >
              See other partners
            </Button>
          </div>
        </div>
      </section>
      
      <PartnersModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialPartners={allPartners}
      />
    </>
  );
}

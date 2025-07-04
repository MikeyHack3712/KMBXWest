import { useState } from 'react';
import AppointmentSection from '@/components/appointment-section';
import AppointmentForm from '@/components/appointment-form';

const Consultation = () => {
  const [isAppointmentFormOpen, setIsAppointmentFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-amber-50 pt-20">
      <AppointmentSection />
      <AppointmentForm 
        isOpen={isAppointmentFormOpen} 
        onClose={() => setIsAppointmentFormOpen(false)} 
      />
    </div>
  );
};

export default Consultation;
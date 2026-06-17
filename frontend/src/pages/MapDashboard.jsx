import React, { useState } from 'react';
import TopNav from '../components/dashboard/TopNav';
import SidebarCharts from '../components/dashboard/SidebarCharts';
import MapCanvas from '../components/dashboard/MapCanvas';
import PropertyModal from '../components/dashboard/PropertyModal';

export default function MapDashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const handleMarkerClick = (property) => {
    setSelectedProperty(property);
    setModalOpen(true);
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-darkBg text-textMain font-outfit relative">
      <TopNav />
      
      <div className="flex-1 flex relative overflow-hidden">
        {/* Left Sidebar */}
        <SidebarCharts />

        {/* Center 3D Map Area */}
        <div className="flex-1 relative">
          <MapCanvas onMarkerClick={handleMarkerClick} />
        </div>
      </div>

      {/* Detail Overlay */}
      <PropertyModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        property={selectedProperty} 
      />
    </div>
  );
}

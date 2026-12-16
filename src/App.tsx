/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { SurfaceCategory, SurfaceItem } from './data/surfaces';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MaterialCatalog } from './components/MaterialCatalog';
import { SpecDrawer } from './components/SpecDrawer';
import { CostEstimator } from './components/CostEstimator';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ShowroomFooter } from './components/ShowroomFooter';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SurfaceCategory>('All Services');
  const [inspectedItem, setInspectedItem] = useState<SurfaceItem | null>(null);
  const [estimatorSurfaceId, setEstimatorSurfaceId] = useState<string>('travertine');
  const [estimatorTierId, setEstimatorTierId] = useState<string>('rockwall-10yr');
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledNotes, setPrefilledNotes] = useState<string>('');

  const bookingNameRef = useRef<HTMLInputElement>(null);

  const scrollToElementAndFocus = (elementId: string, focusInput?: boolean) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    if (focusInput) {
      setTimeout(() => {
        bookingNameRef.current?.focus();
      }, 450);
    }
  };

  const handleEstimateFromDrawer = (item: SurfaceItem, tierId?: string) => {
    setEstimatorSurfaceId(item.estimatorId);
    if (tierId) {
      setEstimatorTierId(tierId);
    }
    setInspectedItem(null);
    setTimeout(() => {
      scrollToElementAndFocus('estimator');
    }, 150);
  };

  const handleRequestMeasurementFromEstimate = (
    serviceName: string,
    notes: string
  ) => {
    setPrefilledService(serviceName);
    setPrefilledNotes(notes);
    scrollToElementAndFocus('booking', true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F6F1] text-[#121922] flex flex-col overflow-x-clip">
        <Header
          onBookMeasurement={() => scrollToElementAndFocus('booking', true)}
        />

        <main className="flex-1">
          <Hero />

          <MaterialCatalog
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onInspectItem={setInspectedItem}
          />

          <CostEstimator
            selectedSurfaceId={estimatorSurfaceId}
            selectedTierId={estimatorTierId}
            onSelectSurfaceId={setEstimatorSurfaceId}
            onSelectTierId={setEstimatorTierId}
            onRequestMeasurementFromEstimate={handleRequestMeasurementFromEstimate}
          />

          <ProjectsShowcase />
        </main>

        <ShowroomFooter
          prefilledService={prefilledService}
          prefilledNotes={prefilledNotes}
          nameInputRef={bookingNameRef}
        />

        <SpecDrawer
          item={inspectedItem}
          onClose={() => setInspectedItem(null)}
          onEstimateMaterial={handleEstimateFromDrawer}
        />
      </div>
    </MotionConfig>
  );
}

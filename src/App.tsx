/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navigation } from './components/Navigation';
import { PresentationOverlay } from './components/PresentationOverlay';
import { ExecutiveSummaryModal } from './components/ExecutiveSummaryModal';

// 10 Report Chapters
import { Chapter01Hero } from './components/chapters/Chapter01Hero';
import { Chapter02Glance } from './components/chapters/Chapter02Glance';
import { Chapter03IdentityHistory } from './components/chapters/Chapter03IdentityHistory';
import { Chapter04VisionMission } from './components/chapters/Chapter04VisionMission';
import { Chapter05OrgStructure } from './components/chapters/Chapter05OrgStructure';
import { Chapter06Administration } from './components/chapters/Chapter06Administration';
import { Chapter07ExcellencePrograms } from './components/chapters/Chapter07ExcellencePrograms';
import { Chapter08Facilities } from './components/chapters/Chapter08Facilities';
import { Chapter09PPDB } from './components/chapters/Chapter09PPDB';
import { Chapter10Closing } from './components/chapters/Chapter10Closing';

import { REPORT_CHAPTERS } from './data/schoolData';
import { playChime } from './utils/soundEffects';

export default function App() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  // Scroll to selected chapter
  const scrollToChapter = useCallback((index: number) => {
    const targetChapter = REPORT_CHAPTERS[index];
    if (!targetChapter) return;

    setActiveChapterIndex(index);
    const element = document.getElementById(targetChapter.id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track scroll position to update reading progress & active chapter
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const percent = totalHeight > 0 ? (currentScroll / totalHeight) * 100 : 0;
      setProgressPercent(percent);

      // Determine active section using scroll offset
      const chapterElements = REPORT_CHAPTERS.map(ch => document.getElementById(ch.id));
      const scrollPos = window.scrollY + window.innerHeight * 0.35;

      for (let i = chapterElements.length - 1; i >= 0; i--) {
        const el = chapterElements[i];
        if (el && el.offsetTop <= scrollPos) {
          setActiveChapterIndex(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fullscreen change handler
  useEffect(() => {
    const handleFsChange = () => {
      const fs = !!document.fullscreenElement;
      setIsFullscreen(fs);
      if (!fs && isPresentationMode) {
        // user pressed Esc in browser
      }
    };

    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, [isPresentationMode]);

  // Toggle fullscreen presentation
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
        // Fallback if blocked
      });
      setIsFullscreen(true);
      setIsPresentationMode(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  const handleTogglePresentation = () => {
    const nextState = !isPresentationMode;
    setIsPresentationMode(nextState);
    if (nextState) {
      // If user starts presentation mode, ensure full screen if desired
      scrollToChapter(activeChapterIndex);
    } else if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Keyboard navigation for presentation mode and general browsing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is inside an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        if (activeChapterIndex < REPORT_CHAPTERS.length - 1) {
          playChime('advance');
          scrollToChapter(activeChapterIndex + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (activeChapterIndex > 0) {
          playChime('advance');
          scrollToChapter(activeChapterIndex - 1);
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (isPresentationMode) {
          setIsPresentationMode(false);
        }
        if (isSummaryOpen) {
          setIsSummaryOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeChapterIndex, isPresentationMode, isSummaryOpen, scrollToChapter]);

  return (
    <div className="min-h-screen bg-[#F5F1E7] text-[#171717] selection:bg-[#D8A33E]/30 selection:text-[#174C35] font-sans-clean antialiased flex flex-col">
      {/* Primary Navigation & Top Bar */}
      <Navigation
        activeChapterIndex={activeChapterIndex}
        onSelectChapter={scrollToChapter}
        onTogglePresentation={handleTogglePresentation}
        onOpenSummary={() => setIsSummaryOpen(true)}
        isPresentationMode={isPresentationMode}
        progressPercent={progressPercent}
      />

      {/* Presentation HUD & Quick Slide Controllers */}
      <PresentationOverlay
        isOpen={isPresentationMode}
        activeChapterIndex={activeChapterIndex}
        onSelectChapter={scrollToChapter}
        onClose={() => setIsPresentationMode(false)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Main Continuous Report Canvas: 10 Chapters */}
      <main className="flex-1 w-full">
        {/* CHAPTER 01 — CINEMATIC INTRODUCTION */}
        <Chapter01Hero
          onExplore={() => scrollToChapter(1)}
          onOpenPresentation={() => {
            setIsPresentationMode(true);
            scrollToChapter(0);
          }}
        />

        {/* CHAPTER 02 — SCHOOL AT A GLANCE */}
        <Chapter02Glance onLearnMore={() => scrollToChapter(2)} />

        {/* CHAPTER 03 — SCHOOL IDENTITY & HISTORY */}
        <Chapter03IdentityHistory />

        {/* CHAPTER 04 — VISION & MISSION */}
        <Chapter04VisionMission />

        {/* CHAPTER 05 — ORGANIZATIONAL STRUCTURE */}
        <Chapter05OrgStructure />

        {/* CHAPTER 06 — ADMINISTRATION & HUMAN RESOURCES */}
        <Chapter06Administration />

        {/* CHAPTER 07 — NINE EDUCATIONAL EXCELLENCE PROGRAMS */}
        <Chapter07ExcellencePrograms />

        {/* CHAPTER 08 — FACILITIES & INFRASTRUCTURE */}
        <Chapter08Facilities />

        {/* CHAPTER 09 — STUDENT ADMISSION (PPDB) & FINANCE */}
        <Chapter09PPDB />

        {/* CHAPTER 10 — CLOSING */}
        <Chapter10Closing
          onBackToTop={() => scrollToChapter(0)}
          onOpenSummary={() => setIsSummaryOpen(true)}
        />
      </main>

      {/* Executive Brief Modal for Lecturers and Academic Review */}
      <ExecutiveSummaryModal
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
      />
    </div>
  );
}

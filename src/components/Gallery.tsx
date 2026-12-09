"use client";

import { useEffect, useMemo, useState } from "react";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "conference", label: "Conferences" },
  { id: "research", label: "Research" },
  { id: "phd", label: "PhD Defense" },
];

const PHOTOS = [
  {
    src: "/images/gallery/defense-thesis.jpg",
    alt: "Abdul Qadir at the PhD thesis defense, Universitat Rovira i Virgili",
    title: "PhD thesis defense",
    place: "URV · 21 September 2026",
    category: "phd",
    featured: true,
  },
  {
    src: "/images/gallery/defense-committee.jpg",
    alt: "Thesis committee with Abdul Qadir after the defense",
    title: "With the thesis committee",
    place: "URV · September 2026",
    category: "phd",
  },
  {
    src: "/images/gallery/defense-portrait.jpg",
    alt: "Abdul Qadir presenting the thesis at URV",
    title: "Thesis presentation",
    place: "URV · September 2026",
    category: "phd",
  },
  {
    src: "/images/gallery/defense-podium.jpg",
    alt: "Abdul Qadir speaking at the thesis defense",
    title: "Defense presentation",
    place: "URV · September 2026",
    category: "phd",
  },
  {
    src: "/images/gallery/defense-supervisors.jpg",
    alt: "Thanks to supervisors Dr Neil Duncan and Prof Francesc Serratosa",
    title: "Supervisors",
    place: "Dr Neil Duncan & Prof Francesc Serratosa",
    category: "phd",
  },
  {
    src: "/images/gallery/defense-card.jpg",
    alt: "Abdul Qadir at the podium after the thesis defense",
    title: "After the defense",
    place: "URV · September 2026",
    category: "phd",
  },
  {
    src: "/images/gallery/irta-ivf-talk.jpg",
    alt: "Presentation on the IVF protocol at IRTA",
    title: "IVF protocol talk",
    place: "IRTA",
    category: "research",
  },
  {
    src: "/images/gallery/sole-measurement.jpg",
    alt: "Senegalese sole measured during research at IRTA",
    title: "Senegalese sole",
    place: "IRTA, La Ràpita",
    category: "research",
  },
  {
    src: "/images/gallery/conference-group.jpg",
    alt: "Conference group photograph",
    title: "Conference group",
    place: "International meeting",
    category: "conference",
    featured: true,
  },
  {
    src: "/images/gallery/greece_01.jpg",
    alt: "ISRPF 2024 - Crete, Greece",
    title: "ISRPF 2024",
    place: "Crete, Greece",
    category: "conference",
  },
  {
    src: "/images/gallery/greece_02.jpg",
    alt: "ISRPF 2024 - Crete, Greece",
    title: "ISRPF 2024",
    place: "Crete, Greece",
    category: "conference",
  },
  {
    src: "/images/gallery/group-photo_orig.jpeg",
    alt: "Conference group",
    title: "ISRPF 2024",
    place: "Crete, Greece",
    category: "conference",
  },
  {
    src: "/images/gallery/sole2.jpg",
    alt: "PhD Research Team",
    title: "Research Team",
    place: "IRTA, La Ràpita",
    category: "research",
  },
  {
    src: "/images/gallery/sole4.jpg",
    alt: "Research Presentation",
    title: "Research Team",
    place: "IRTA, La Ràpita",
    category: "research",
  },
  {
    src: "/images/gallery/fertilized_eggs.jpg",
    alt: "Research Presentation",
    title: "Senegalese sole research",
    place: "IRTA, La Ràpita",
    category: "research",
  },
  {
    src: "/images/gallery/ai_workshop1.jpeg",
    alt: "Research Presentation",
    title: "AI & Robotics workshop",
    place: "Zeytinburnu, Istanbul, 2025",
    category: "Ai Workshop",
  },
  {
    src: "/images/gallery/ai_workshop2.jpeg",
    alt: "AI and robotics workshop",
    title: "AI & Robotics workshop",
    place: "Zeytinburnu, Istanbul, 2025",
    category: "Ai Workshop",
  },
];

export function Gallery() {
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => PHOTOS.filter((photo) => filter === "all" || photo.category === filter),
    [filter],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight") setIndex((current) => (current === null ? current : (current + 1) % visible.length));
      if (event.key === "ArrowLeft") {
        setIndex((current) => (current === null ? current : (current - 1 + visible.length) % visible.length));
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, visible.length]);

  const current = index === null ? null : visible[index];

  return (
    <>
      <div className="gallery-filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            className={`filter-btn${filter === item.id ? " active" : ""}`}
            type="button"
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {visible.map((photo, photoIndex) => (
          <button
            className={`gallery-item fade-in${"featured" in photo && photo.featured ? " featured" : ""}`}
            type="button"
            key={photo.src}
            onClick={() => setIndex(photoIndex)}
          >
            <div className="gallery-img-wrapper">
              <img src={photo.src} alt={photo.alt} />
              <div className="gallery-overlay">
                <i className="fas fa-expand" />
              </div>
            </div>
            <div className="gallery-caption">
              <h4>{photo.title}</h4>
              <p>{photo.place}</p>
            </div>
          </button>
        ))}
      </div>
      <div
        className={`lightbox${current ? " active" : ""}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIndex(null);
        }}
      >
        <button className="lightbox-close" aria-label="Close" type="button" onClick={() => setIndex(null)}>
          <i className="fas fa-times" />
        </button>
        <button
          className="lightbox-prev"
          aria-label="Previous"
          type="button"
          onClick={() => setIndex((currentIndex) => (currentIndex === null ? 0 : (currentIndex - 1 + visible.length) % visible.length))}
        >
          <i className="fas fa-chevron-left" />
        </button>
        <button
          className="lightbox-next"
          aria-label="Next"
          type="button"
          onClick={() => setIndex((currentIndex) => (currentIndex === null ? 0 : (currentIndex + 1) % visible.length))}
        >
          <i className="fas fa-chevron-right" />
        </button>
        {current ? (
          <div className="lightbox-content">
            <img src={current.src} alt={current.alt} />
            <p className="lightbox-caption">
              {current.title} — {current.place}
            </p>
          </div>
        ) : null}
      </div>
    </>
  );
}

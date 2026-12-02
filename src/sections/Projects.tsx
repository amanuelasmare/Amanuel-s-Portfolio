import { useState } from 'react';
import ProjectArchive from '../components/ProjectArchive';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Section from '../components/Section';
import { projects } from '../data/content';
import type { Project } from '../data/types';
import { useTranslation } from '../i18n';
import styles from './Projects.module.css';

export default function Projects() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const [technology, setTechnology] = useState<string | null>(null);

  if (projects.length === 0) {
    return null;
  }

  const technologies = Array.from(new Set(projects.flatMap((project) => project.technologies))).sort((a, b) =>
    a.localeCompare(b),
  );
  const showFilters = projects.length > 1 && technologies.length > 1;
  const visibleProjects = technology
    ? projects.filter((project) => project.technologies.includes(technology))
    : projects;

  return (
    <Section
      id="projects"
      eyebrow={t('section.projects.eyebrow') ?? ''}
      title={t('section.projects.title') ?? ''}
      wide
    >
      {showFilters ? (
        <div className={styles.toolbar} role="group" aria-label={t('project.filter.label') ?? undefined}>
          <button
            type="button"
            className={styles.filter}
            aria-pressed={technology === null}
            onClick={() => setTechnology(null)}
          >
            {t('project.filter.all')}
          </button>
          {technologies.map((item) => (
            <button
              key={item}
              type="button"
              className={styles.filter}
              aria-pressed={technology === item}
              onClick={() => setTechnology(item)}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      <div className={styles.grid}>
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={projects.length === 1}
            onOpen={() => {
              setSelected(project);
              setOpen(true);
            }}
          />
        ))}
      </div>

      {visibleProjects.length === 0 ? <p className={styles.empty}>{t('project.filter.empty')}</p> : null}

      <ProjectArchive />

      {selected ? <ProjectModal project={selected} open={open} onClose={() => setOpen(false)} /> : null}
    </Section>
  );
}

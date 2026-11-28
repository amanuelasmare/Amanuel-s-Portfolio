import { useState } from 'react';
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

  if (projects.length === 0) {
    return null;
  }

  return (
    <Section
      id="projects"
      eyebrow={t('section.projects.eyebrow') ?? ''}
      title={t('section.projects.title') ?? ''}
      wide
    >
      <div className={styles.grid}>
        {projects.map((project) => (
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

      {selected ? <ProjectModal project={selected} open={open} onClose={() => setOpen(false)} /> : null}
    </Section>
  );
}

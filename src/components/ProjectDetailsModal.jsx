import { useId } from 'react';
import { ExternalLink } from 'lucide-react';
import AssetImage from './AssetImage';
import DetailsDialog from './DetailsDialog';

export default function ProjectDetailsModal({ project, opener, onClosed }) {
  const descriptionId = useId();
  const overview = project.overview || project.description || project.subtitle;
  const technologies = project.stacks || project.tags || [];

  return (
    <DetailsDialog title={project.title} closeLabel="Close project details" contentLabel="Project information"
      opener={opener} onClosed={onClosed} data-project-id={project.id} aria-describedby={overview ? descriptionId : undefined}>
      {project.image && <AssetImage src={project.image} alt={project.title} className="project-modal-media" hideUnavailable />}
      {overview && <section><h3>Overview</h3><p id={descriptionId}>{overview}</p></section>}
      {project.features?.length > 0 && <section><h3>Key features</h3><ul>{project.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul></section>}
      {technologies.length > 0 && <section><h3>Technologies used</h3><ul className="project-modal-stacks">
        {technologies.map((stack, index) => <li key={index}>{stack}</li>)}
      </ul></section>}
      {(project.role || project.contributions?.length > 0) && <section><h3>My role and contributions</h3>
        {project.role && <p>{project.role}</p>}
        {project.contributions?.length > 0 && <ul>{project.contributions.map((item, index) => <li key={index}>{item}</li>)}</ul>}
      </section>}
      {project.year && <section><h3>Year</h3><p>{project.year}</p></section>}
      {project.links?.length > 0 && <section><h3>Project links</h3><div className="project-modal-links">
        {project.links.filter(link => /^https?:\/\//i.test(link.url)).map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<ExternalLink size={16} aria-hidden="true" /></a>)}
      </div></section>}
    </DetailsDialog>
  );
}

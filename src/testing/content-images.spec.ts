import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

import { readEmbeddedImage } from './embedded-image';

// These tests read the real content files, so a missing, broken or placeholder picture fails the build.
const DATA_URL = /^data:image\/(png|jpeg);base64,(.+)$/;
const MIN_ICON_PX = 40;
const MIN_PICTURE_PX = 90;
const MIN_GALLERY_PX = 300;
// Below this a picture is a blank square, not a photo, logo or icon.
const MIN_BYTES = 500;

const SRC = join(__dirname, '..');
const load = (file: string): any[] => JSON.parse(readFileSync(join(SRC, 'assets/data/projectdissimilar', file), 'utf8'));

const problemWith = (base64: string, minPx: number): string | null => {
  const image = readEmbeddedImage(base64 || '');
  if (!image) { return 'is missing or is not a complete PNG/JPEG'; }
  if (image.bytes < MIN_BYTES) { return `is a placeholder (${image.bytes} bytes)`; }
  // Wide logos are short, so the longer side decides.
  if (Math.max(image.width, image.height) < minPx) { return `is too small (${image.width}x${image.height})`; }
  return null;
};

/** For pictures the page puts straight into `src`: without the data: prefix the browser asks for a file that does not exist. */
const problemWithDataUrl = (url: string, minPx: number): string | null => {
  const match = DATA_URL.exec(url || '');
  return match ? problemWith(match[2], minPx) : 'does not start with "data:image/png;base64," or "data:image/jpeg;base64,"';
};

const report = (label: string, problem: string | null): string[] => problem ? [`${label}: ${problem}`] : [];

const iconProblems = (owner: string, skills: any[]): string[] => skills.flatMap(skill => skill['font-awesome']
  ? report(`${owner} > ${skill.name}`, /^fa[sbr] fa-[a-z0-9-]+$/.test(skill.icon) ? null : `"${skill.icon}" is not an icon class`)
  : report(`${owner} > ${skill.name}`, problemWithDataUrl(skill.icon, MIN_ICON_PX)));

describe('content images', () => {
  const projects = load('projects.json');
  const projectDetails = load('project_details.json');

  it('every project gallery picture is real and has a name', () => {
    const problems = projectDetails.flatMap(project => project.gallery.flatMap((picture, i) => [
      ...report(`${project.name} > picture ${i + 1}`, problemWithDataUrl(picture.image, MIN_GALLERY_PX)),
      ...report(`${project.name} > picture ${i + 1}`, picture.imageName ? null : 'has no name')
    ]));
    expect(problems).toEqual([]);
  });

  it('every project shown in the grid has a main picture and a gallery', () => {
    const problems = projects.filter(project => project.active).flatMap(project => {
      const details = projectDetails.find(item => item.id === project.projectId);
      return [
        ...report(`${project.name} > main picture`, problemWith(project.mainImage, MIN_PICTURE_PX)),
        ...report(`${project.name} > gallery`, details?.gallery.length ? null : 'is empty')
      ];
    });
    expect(problems).toEqual([]);
  });

  it('a hidden project has a real main picture or none', () => {
    const problems = projects.filter(project => !project.active && project.mainImage)
      .flatMap(project => report(`${project.name} > main picture`, problemWith(project.mainImage, MIN_PICTURE_PX)));
    expect(problems).toEqual([]);
  });

  it('every technology and skill icon is real', () => {
    const problems = [
      ...projectDetails.flatMap(project => iconProblems(project.name, project.skills)),
      ...iconProblems('Skills page', load('skills_list.json'))
    ];
    expect(problems).toEqual([]);
  });

  it('every company, school and profile picture is real', () => {
    const problems = [
      ...load('positions.json').flatMap(item => report(item.companyName, problemWith(item.companyImage, MIN_PICTURE_PX))),
      ...load('education.json').flatMap((item, i) => report(`education ${i + 1}`, problemWith(item.image, MIN_PICTURE_PX))),
      ...load('profile_pictures.json').flatMap((item, i) => report(`profile picture ${i + 1}`, problemWith(item.image, MIN_PICTURE_PX)))
    ];
    expect(problems).toEqual([]);
  });

  it('every site file the content links to exists', () => {
    const missing = load('social_icons.json').map(item => item.url)
      .filter(url => url.startsWith('assets/') && !existsSync(join(SRC, url)));
    expect(missing).toEqual([]);
  });

  it('spots a missing prefix, a placeholder and a cut-off picture', () => {
    const placeholder = 'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAAJ0lEQVR42u3NMQ0AAAwDoPpXU4lVsWMJGCA9FoFAIBAIBAKBQPAlGPp6QHkB' +
      'IDyeAAAAAElFTkSuQmCC';
    const real = projects.find(project => project.active).mainImage;
    expect(problemWithDataUrl(placeholder, 1)).toContain('does not start with');
    expect(problemWith(placeholder, 1)).toContain('placeholder');
    expect(problemWith(real.slice(0, 2000), 1)).toContain('not a complete');
    expect(problemWith(undefined, 1)).toContain('missing');
    expect(problemWith(real, 5000)).toContain('too small');
  });
});

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { of } from 'rxjs';

import { SkillsPageComponent } from './skills-page.component';
import { SkillsPageService } from './skills-page.service';
import { MetaTagsService } from '../shared/meta-tags/meta-tags.service';
import { metaSpy, titleSpy, metaTagsServiceStub } from '../../testing/meta-stubs';

describe('SkillsPageComponent', () => {
  let component: SkillsPageComponent;
  let meta: any;
  let title: any;

  beforeEach(() => {
    meta = metaSpy();
    title = titleSpy();

    const skillsService = {
      getSkillsList: () => of([
        { name: 'a', category: 'ai' },
        { name: 'b', category: 'cloud' }
      ]),
      getSkillsContent: () => of([{ blurb: 'hi' }]),
      getAiCapabilities: () => of([{ name: 'MCP' }]),
      getClaudeSkills: () => of([{ name: 'MARC' }]),
      getCertifications: () => of([{ issuer: 'Anthropic', items: [] }])
    };

    TestBed.configureTestingModule({
      declarations: [SkillsPageComponent],
      providers: [
        { provide: SkillsPageService, useValue: skillsService },
        { provide: Meta, useValue: meta },
        { provide: Title, useValue: title },
        { provide: MetaTagsService, useValue: metaTagsServiceStub() }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).overrideTemplate(SkillsPageComponent, '');

    component = TestBed.createComponent(SkillsPageComponent).componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('groupSkills groups by category in display order and drops empty groups', () => {
    component.skills = [
      { name: 'c', category: 'cloud' },
      { name: 'b', category: 'ai' },
      { name: 'a', category: 'ai' }
    ] as any;
    component.groupSkills();
    expect(component.skillGroups.map(group => [group.title, group.skills.map(skill => skill.name)])).toEqual([
      ['Applied AI', ['b', 'a']],
      ['Cloud and delivery', ['c']]
    ]);
  });

  it('ngOnInit loads skills, skills content, AI capabilities, Claude Skills and certifications', () => {
    component.ngOnInit();
    expect(component.skills.length).toBe(2);
    expect(component.skillGroups.length).toBe(2);
    expect(component.aiCapabilities).toEqual([{ name: 'MCP' }]);
    expect(component.claudeSkills).toEqual([{ name: 'MARC' }]);
    expect(component.certifications).toEqual([{ issuer: 'Anthropic', items: [] }]);
    expect(component.skillsContent).toEqual({ blurb: 'hi' });
  });

  it('setMetaData sets the title, description and content type', () => {
    component.setMetaData();
    expect(title.setTitle).toHaveBeenCalledWith('TITLE | Skills');
    expect(meta.addTag).toHaveBeenCalledWith({ name: 'description', content: 'Skills Page' });
  });
});

describe('SkillsPageComponent template', () => {
  let page: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([])],
      declarations: [SkillsPageComponent],
      providers: [
        { provide: SkillsPageService, useValue: {
          getSkillsList: () => of([
            { name: 'Python', category: 'ai', 'font-awesome': true, icon: 'fab fa-python' },
            { name: 'RAG', category: 'ai', icon: 'data:image/png;base64,AA==' },
            { name: 'Line management', category: 'consulting', 'font-awesome': true, icon: 'fas fa-users' }
          ]),
          getSkillsContent: () => of([{ title: 'Architect', credential: 'Certified', content: '<p>Intro</p>' }]),
          getAiCapabilities: () => of([
            { name: 'Agents', summary: 's', tools: ['Claude Code'], evidence: { label: 'Quiz', route: '/portfolio/12' } },
            { name: 'MCP', summary: 's', tools: [], evidence: { label: 'Repo', url: 'https://example.com/repo' } }
          ]),
          getClaudeSkills: () => of([
            { name: 'MARC', summary: 'Reviews designs', usage: 'Before proposals' },
            { name: 'Evals', summary: 's', usage: 'u', article: { title: 'Write-up', url: 'https://example.com/post' } }
          ]),
          getCertifications: () => of([{ issuer: 'Anthropic', items: [
            { name: 'Linked', date: '2026', url: 'https://example.com/badge' },
            { name: 'Plain', date: 'Nov 2025', note: 'First here' }
          ] }])
        } },
        { provide: Meta, useValue: metaSpy() },
        { provide: Title, useValue: titleSpy() },
        { provide: MetaTagsService, useValue: metaTagsServiceStub() }
      ]
    });
    const fixture = TestBed.createComponent(SkillsPageComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  it('links each AI capability to its evidence, on this site or outside it', () => {
    const links = Array.from(page.querySelectorAll('.capability__evidence')).map(link => link.getAttribute('href'));
    expect(links).toEqual(['/portfolio/12', 'https://example.com/repo']);
  });

  it('shows the headline credential in the intro, outside the closed sections', () => {
    expect(page.querySelector('.skills-page__intro .skills-page__credential').textContent).toBe('Certified');
  });

  it('describes each Claude Skill and how it is used, linking only to a published article', () => {
    const section = page.querySelector('.claude-skills');
    expect(section.textContent).toContain('Reviews designs');
    expect(section.textContent).toContain('Before proposals');
    const links = Array.from(section.querySelectorAll('a')).map(link => [link.textContent, link.getAttribute('href')]);
    expect(links).toEqual([['Write-up', 'https://example.com/post']]);
  });

  it('keeps Claude Skills, certifications and toolkit closed until opened, showing how many each holds', () => {
    const sections = Array.from(page.querySelectorAll('details'));
    expect(sections.map(section => section.open)).toEqual([false, false, false]);
    expect(sections.map(section => section.querySelector('.skills-page__count').textContent)).toEqual(['2', '2', '3']);
  });

  it('links a certification only when it has a credential url', () => {
    const items = page.querySelectorAll('.certifications li');
    expect(items[0].querySelector('a').getAttribute('href')).toBe('https://example.com/badge');
    expect(items[0].textContent).toContain('2026');
    expect(items[1].querySelector('a')).toBeNull();
    expect(items[1].textContent).toContain('Nov 2025');
    expect(items[1].querySelector('.certifications__note').textContent).toBe('First here');
    expect(items[0].querySelector('.certifications__note')).toBeNull();
  });

  it('lists each skill by name only, with no length of experience', () => {
    const names = Array.from(page.querySelectorAll('.toolkit li')).map(item => item.textContent.trim());
    expect(names).toEqual(['Python', 'RAG', 'Line management']);
  });
});

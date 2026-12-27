import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { of } from 'rxjs';
import moment from 'moment';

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

  it('convertMonths returns months under a year and rounded years above', () => {
    expect(component.convertMonths(6)).toBe('6 m');
    expect(component.convertMonths(18)).toBe('1.5 y');
  });

  it('convertMonths returns raw months just below the 1-year rounding range', () => {
    expect(component.convertMonths(9)).toBe('9 m');
  });

  it('convertMonths rounds 10-12 months up to 1 year', () => {
    expect(component.convertMonths(10)).toBe('1 y');
    expect(component.convertMonths(11)).toBe('1 y');
    expect(component.convertMonths(12)).toBe('1 y');
  });

  it('calculateExperience reports months for recent dates', () => {
    const recent = moment().subtract(2, 'months').format('DD-MM-YYYY');
    expect(component.calculateExperience(recent)).toMatch(/ m$/);
  });

  it('calculateExperience reports raw months just below the 1-year rounding range', () => {
    const nineMonthsAgo = moment().subtract(9, 'months').format('DD-MM-YYYY');
    expect(component.calculateExperience(nineMonthsAgo)).toMatch(/ m$/);
  });

  it('calculateExperience rounds 10-11 months up to 1 year', () => {
    const tenMonthsAgo = moment().subtract(10, 'months').format('DD-MM-YYYY');
    const elevenMonthsAgo = moment().subtract(11, 'months').format('DD-MM-YYYY');
    expect(component.calculateExperience(tenMonthsAgo)).toBe('1 y');
    expect(component.calculateExperience(elevenMonthsAgo)).toBe('1 y');
  });

  it('calculateExperience reports years for old dates', () => {
    expect(component.calculateExperience('01-01-2000')).toMatch(/ y$/);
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
            { name: 'Python', category: 'ai', 'font-awesome': true, icon: 'fab fa-python', activeUsage: false, experience: 18 },
            { name: 'RAG', category: 'ai', icon: 'data:image/png;base64,AA==', activeUsage: true, experience: '01-01-2000' },
            { name: 'Line management', category: 'consulting', 'font-awesome': true, icon: 'fas fa-users' }
          ]),
          getSkillsContent: () => of([{ title: 'Architect', content: '<p>Intro</p>' }]),
          getAiCapabilities: () => of([
            { name: 'Agents', summary: 's', tools: ['Claude Code'], evidence: { label: 'Quiz', route: '/portfolio/12' } },
            { name: 'MCP', summary: 's', tools: [], evidence: { label: 'Repo', url: 'https://example.com/repo' } }
          ]),
          getClaudeSkills: () => of([{ name: 'MARC', summary: 'Reviews designs', usage: 'Before proposals' }]),
          getCertifications: () => of([{ issuer: 'Anthropic', items: [
            { name: 'Linked', year: '2026', url: 'https://example.com/badge' },
            { name: 'Plain', note: 'First' }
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

  it('describes each Claude Skill and how it is used, without linking to it', () => {
    const section = page.querySelector('.claude-skills');
    expect(section.textContent).toContain('Reviews designs');
    expect(section.textContent).toContain('Before proposals');
    expect(section.querySelector('a')).toBeNull();
  });

  it('keeps Claude Skills, certifications and toolkit closed until opened, showing how many each holds', () => {
    const sections = Array.from(page.querySelectorAll('details'));
    expect(sections.map(section => section.open)).toEqual([false, false, false]);
    expect(sections.map(section => section.querySelector('.skills-page__count').textContent)).toEqual(['1', '2', '3']);
  });

  it('links a certification only when it has a credential url', () => {
    const items = page.querySelectorAll('.certifications li');
    expect(items[0].querySelector('a').getAttribute('href')).toBe('https://example.com/badge');
    expect(items[0].textContent).toContain('2026');
    expect(items[1].querySelector('a')).toBeNull();
    expect(items[1].textContent).toContain('First');
  });

  it('shows experience without hovering, and no label for a skill without one', () => {
    const labels = Array.from(page.querySelectorAll('.toolkit__experience')).map(label => label.textContent);
    expect(page.querySelectorAll('.toolkit li').length).toBe(3);
    expect(labels.length).toBe(2);
    expect(labels[0]).toBe('1.5 y');
    expect(labels[1]).toMatch(/^\d+ y$/);
  });
});

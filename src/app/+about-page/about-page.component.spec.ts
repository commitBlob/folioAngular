import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { Meta, Title } from '@angular/platform-browser';
import { of } from 'rxjs';
import { existsSync } from 'fs';
import { join } from 'path';

import { AboutPageComponent } from './about-page.component';
import { AboutPageService } from './about-page.service';
import { SOCIAL_ICON_TYPES } from './social-icon';
import { MetaTagsService } from '../shared/meta-tags/meta-tags.service';
import { metaSpy, titleSpy, metaTagsServiceStub } from '../../testing/meta-stubs';

describe('AboutPageComponent', () => {
  let component: AboutPageComponent;
  let aboutService: any;
  let router: { navigate: jest.Mock };
  let meta: any;
  let title: any;

  beforeEach(() => {
    aboutService = {
      getImages: () => of(['pic1', 'pic2']),
      getSocialIcons: () => of([{ icon: 'fab fa-twitter', url: 'https://twitter.com/x', name: 'twitter', type: 'ex' }])
    };
    router = { navigate: jest.fn() };
    meta = metaSpy();
    title = titleSpy();

    TestBed.configureTestingModule({
      declarations: [AboutPageComponent],
      providers: [
        { provide: AboutPageService, useValue: aboutService },
        { provide: Router, useValue: router },
        { provide: Meta, useValue: meta },
        { provide: Title, useValue: title },
        { provide: MetaTagsService, useValue: metaTagsServiceStub() }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).overrideTemplate(AboutPageComponent, '');

    component = TestBed.createComponent(AboutPageComponent).componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('bounceImage toggles the bouncer class on mouseover and out', () => {
    component.bounceImage({ type: 'mouseover' });
    expect(component.bouncer).toBe('bounce-out');
    component.bounceImage({ type: 'mouseout' });
    expect(component.bouncer).toBe('no-bounce');
  });

  it('generateImage prefixes the base64 jpeg header', () => {
    expect(component.generateImage('XYZ')).toBe('data:image/jpeg;base64,XYZ');
  });

  it('doNavigate routes to the given path', () => {
    component.doNavigate('skills');
    expect(router.navigate).toHaveBeenCalledWith(['skills']);
  });

  it('calculateAge produces a positive number of years', () => {
    component.calculateAge();
    expect(component.age).toBeGreaterThan(0);
    expect(component.age).toBeLessThan(60);
  });

  it('ngOnInit loads pictures and icons and clears the loading flag', () => {
    component.ngOnInit();
    expect(component.profilePictures).toEqual(['pic1', 'pic2']);
    expect(component.socialIcons).toEqual([{ icon: 'fab fa-twitter', url: 'https://twitter.com/x', name: 'twitter', type: 'ex' }]);
    expect(component.isLoading).toBe(false);
  });

  it('reportUnknownSocialTypes logs an error only for unknown types', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    component.reportUnknownSocialTypes([
      { icon: 'a', url: '/a', name: 'good', type: 'in' },
      { icon: 'b', url: '/b', name: 'typo', type: 'inn' as any }
    ]);
    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0][0]).toContain('"inn"');
    expect(error.mock.calls[0][0]).toContain('"typo"');
    error.mockRestore();
  });

  it('setMetaData wires up title, description, og and twitter tags', () => {
    component.setMetaData();
    expect(title.setTitle).toHaveBeenCalledWith('TITLE | About');
    expect(meta.addTag).toHaveBeenCalledWith({ name: 'description', content: 'desc' });
    expect(meta.addTags).toHaveBeenCalled();
  });
});

describe('AboutPageComponent social icons', () => {
  const socialFixture = [
    { icon: 'fas fa-at', url: '/contact', name: 'Contact', type: 'in' },
    { icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/x/', name: 'LinkedIn', type: 'ex' },
    { icon: 'fab fa-github', url: 'https://github.com/x', name: 'GitHub', type: 'ex' },
    { icon: 'fas fa-cloud-download-alt', url: 'assets/CV.pdf', name: 'Download CV', type: 'dl' }
  ];
  let element: HTMLElement;
  let links: HTMLAnchorElement[];

  const render = (icons: any[]) => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes([])],
      declarations: [AboutPageComponent],
      providers: [
        { provide: AboutPageService, useValue: {
          getImages: () => of([{ image: 'A' }, { image: 'B' }]),
          getSocialIcons: () => of(icons)
        } },
        { provide: Meta, useValue: metaSpy() },
        { provide: Title, useValue: titleSpy() },
        { provide: MetaTagsService, useValue: metaTagsServiceStub() }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    const fixture = TestBed.createComponent(AboutPageComponent);
    fixture.detectChanges();
    element = fixture.nativeElement;
    links = Array.from(element.querySelectorAll('.social-icon a'));
  };

  const linkNamed = (name: string) => links.find((a) => a.title === name);

  describe('with the known types', () => {
    beforeEach(() => render(socialFixture));

    it('renders one link per social icon in a single list', () => {
      expect(links.map((a) => a.title)).toEqual(['Contact', 'LinkedIn', 'GitHub', 'Download CV']);
      expect(element.querySelectorAll('.icons-wrapper ul').length).toBe(1);
    });

    it('only the CV link carries the download attribute', () => {
      expect(links.filter((a) => a.hasAttribute('download')).map((a) => a.title)).toEqual(['Download CV']);
    });

    it('the contact icon is an in-app router link to /contact in the same tab', () => {
      const contact = linkNamed('Contact');
      expect(contact.getAttribute('href')).toBe('/contact');
      expect(contact.hasAttribute('target')).toBe(false);
      expect(contact.hasAttribute('download')).toBe(false);
    });

    it('the CV link downloads a base-relative file in the same tab', () => {
      const cv = linkNamed('Download CV');
      expect(cv.getAttribute('href')).toBe('assets/CV.pdf');
      expect(cv.getAttribute('href')).not.toContain('..');
      expect(cv.hasAttribute('download')).toBe(true);
      expect(cv.hasAttribute('target')).toBe(false);
    });

    it('external links open in a new tab without leaking the opener', () => {
      ['LinkedIn', 'GitHub'].forEach((name) => {
        const link = linkNamed(name);
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
        expect(link.hasAttribute('download')).toBe(false);
      });
    });

    it('every icon-only link has an accessible name and hides the decorative glyph', () => {
      links.forEach((a) => {
        expect(a.getAttribute('aria-label')).toBe(a.title);
        expect(a.querySelector('i').getAttribute('aria-hidden')).toBe('true');
      });
    });
  });

  it('renders no link for an unknown type instead of guessing a behaviour', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    render([...socialFixture, { icon: 'fas fa-bug', url: 'https://example.com', name: 'Typo', type: 'inn' }]);
    expect(links.map((a) => a.title)).toEqual(['Contact', 'LinkedIn', 'GitHub', 'Download CV']);
    expect(error).toHaveBeenCalledTimes(1);
    error.mockRestore();
  });

  describe('the shipped social_icons.json', () => {
    const data: any[] = require('../../assets/data/projectdissimilar/social_icons.json');

    it('routes Contact in-app and marks only the CV as a download', () => {
      const contact = data.find((s) => s.name === 'Contact');
      expect(contact.url).toBe('/contact');
      expect(contact.type).toBe('in');
      expect(data.filter((s) => s.type === 'dl').map((s) => s.name)).toEqual(['Download CV']);
    });

    it('only uses known types', () => {
      data.forEach((s) => expect(SOCIAL_ICON_TYPES).toContain(s.type));
    });

    it('points the CV at an existing file, relative to <base href> (no ../)', () => {
      const cv = data.find((s) => s.type === 'dl');
      expect(cv.url.indexOf('..')).toBe(-1);
      expect(cv.url.charAt(0)).not.toBe('/');
      expect(existsSync(join(__dirname, '..', '..', cv.url))).toBe(true);
    });
  });
});

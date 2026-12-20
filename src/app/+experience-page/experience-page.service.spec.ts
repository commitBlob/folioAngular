import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ExperiencePageService } from './experience-page.service';

describe('ExperiencePageService', () => {
  let service: ExperiencePageService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), ExperiencePageService]
    });
    service = TestBed.inject(ExperiencePageService);
    httpMock = TestBed.inject(HttpTestingController);
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getProjectsList GETs ./assets/data/projectdissimilar/projects.json and wraps result as { payload }', () => {
    const raw = [{ ok: true }];
    service.getProjectsList().subscribe((res: any) => expect(res).toEqual({ payload: raw }));
    const req = httpMock.expectOne('./assets/data/projectdissimilar/projects.json');
    expect(req.request.method).toBe('GET');
    req.flush(raw);
  });

  const cases: { method: keyof ExperiencePageService; url: string }[] = [
    { method: 'getPositions', url: './assets/data/projectdissimilar/positions.json' },
    { method: 'getEducation', url: './assets/data/projectdissimilar/education.json' },
    { method: 'getCareerProgression', url: './assets/data/projectdissimilar/career_progression.json' }
  ];

  cases.forEach(({ method, url }) => {
    it(`${method} GETs ${url}`, () => {
      const data = [{ ok: true }];
      (service[method] as any)().subscribe((res: any) => expect(res).toEqual(data));
      const req = httpMock.expectOne(url);
      expect(req.request.method).toBe('GET');
      req.flush(data);
    });
  });

  it('getProjectsList surfaces errors through the catch handler', () => {
    let didError = false;
    service.getProjectsList().subscribe({ error: () => didError = true });
    const req = httpMock.expectOne('./assets/data/projectdissimilar/projects.json');
    req.error(new ProgressEvent('error'));
    expect(didError).toBe(true);
  });

  it('handleError maps message, status and the server-error fallback', () => {
    const collect = (err: any): string => {
      let msg: string;
      (service as any).handleError(err).subscribe({ error: (e: Error) => (msg = e.message) });
      return msg;
    };
    expect(collect({ message: 'boom' })).toBe('boom');
    expect(collect({ status: 500, statusText: 'Server Error' })).toBe('500 - Server Error');
    expect(collect({})).toBe('Server error');
  });
});

import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PortfolioPageService } from './portfolio-page.service';

describe('PortfolioPageService', () => {
  let service: PortfolioPageService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), PortfolioPageService]
    });
    service = TestBed.inject(PortfolioPageService);
    httpMock = TestBed.inject(HttpTestingController);
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getProjects GETs ./assets/data/projectdissimilar/projects.json', () => {
    const data = [{ id: 'p1' }];
    service.getProjects().subscribe(res => expect(res).toEqual(data));
    const req = httpMock.expectOne('./assets/data/projectdissimilar/projects.json');
    expect(req.request.method).toBe('GET');
    req.flush(data);
  });

  it('getProjects surfaces errors through the catch handler', () => {
    let didError = false;
    service.getProjects().subscribe({ error: () => didError = true });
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
    expect(collect({ status: 503, statusText: 'Unavailable' })).toBe('503 - Unavailable');
    expect(collect({})).toBe('Server error');
  });
});

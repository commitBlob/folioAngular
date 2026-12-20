import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AboutPageService } from './about-page.service';

describe('AboutPageService', () => {
  let service: AboutPageService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), AboutPageService]
    });
    service = TestBed.inject(AboutPageService);
    httpMock = TestBed.inject(HttpTestingController);
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getImages GETs ./assets/data/projectdissimilar/profile_pictures.json', () => {
    const data = [{ id: 1 }];
    service.getImages().subscribe(res => expect(res).toEqual(data));
    const req = httpMock.expectOne('./assets/data/projectdissimilar/profile_pictures.json');
    expect(req.request.method).toBe('GET');
    req.flush(data);
  });

  it('getSocialIcons GETs ./assets/data/projectdissimilar/social_icons.json', () => {
    const data = [{ id: 2 }];
    service.getSocialIcons().subscribe(res => expect(res).toEqual(data));
    const req = httpMock.expectOne('./assets/data/projectdissimilar/social_icons.json');
    expect(req.request.method).toBe('GET');
    req.flush(data);
  });

  it('getImages surfaces errors through the catch handler', () => {
    let didError = false;
    service.getImages().subscribe({ error: () => didError = true });
    const req = httpMock.expectOne('./assets/data/projectdissimilar/profile_pictures.json');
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
    expect(collect({ status: 404, statusText: 'Not Found' })).toBe('404 - Not Found');
    expect(collect({})).toBe('Server error');
  });
});

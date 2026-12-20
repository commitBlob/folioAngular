import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProjectDetailsService } from './project-details.service';

describe('ProjectDetailsService', () => {
  let service: ProjectDetailsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), ProjectDetailsService]
    });
    service = TestBed.inject(ProjectDetailsService);
    httpMock = TestBed.inject(HttpTestingController);
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Assert after flush, never inside subscribe: RxJS 6 rethrows a failed expect from a next
  // handler asynchronously, so an assertion there cannot fail the test.
  const detailsFor = (projectId: string, allItems: any[]): any[] => {
    let result: any[];
    service.getProjectDetails(projectId).subscribe(res => (result = res));
    httpMock.expectOne('./assets/data/projectdissimilar/project_details.json').flush(allItems);
    return result;
  };

  it('getProjectDetails GETs project_details.json', () => {
    service.getProjectDetails('abc').subscribe();
    const req = httpMock.expectOne('./assets/data/projectdissimilar/project_details.json');
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('getProjectDetails returns only the item matching the given id', () => {
    expect(detailsFor('abc', [{ id: 'abc' }, { id: 'xyz' }])).toEqual([{ id: 'abc' }]);
    expect(detailsFor('xyz', [{ id: 'abc' }, { id: 'xyz' }])).toEqual([{ id: 'xyz' }]);
  });

  it('getProjectDetails matches a numeric id against the string route param', () => {
    expect(detailsFor('8', [{ id: 8 }, { id: 9 }])).toEqual([{ id: 8 }]);
  });

  it('getProjectDetails returns an empty array when no item matches', () => {
    expect(detailsFor('99', [{ id: 8 }, { id: 9 }])).toEqual([]);
  });

  it('getProjectDetails surfaces errors through the catch handler', () => {
    let didError = false;
    service.getProjectDetails('abc').subscribe({ error: () => didError = true });
    const req = httpMock.expectOne('./assets/data/projectdissimilar/project_details.json');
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

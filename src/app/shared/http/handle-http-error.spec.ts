import { handleHttpError } from './handle-http-error';

describe('handleHttpError', () => {
  let error: jest.SpyInstance;

  beforeEach(() => {
    error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => error.mockRestore());

  const collect = (err: any): Error => {
    let caught: Error;
    handleHttpError(err).subscribe({ error: (e: Error) => (caught = e) });
    return caught;
  };

  it('rethrows an Error with the message, status text or server-error fallback', () => {
    expect(collect({ message: 'boom' })).toEqual(new Error('boom'));
    expect(collect({ status: 404, statusText: 'Not Found' }).message).toBe('404 - Not Found');
    expect(collect({}).message).toBe('Server error');
  });

  it('rethrows a real Error so a stack is available', () => {
    expect(collect({ message: 'boom' }) instanceof Error).toBe(true);
    expect(collect({ message: 'boom' }).stack).toBeTruthy();
  });

  it('logs the message once per failure', () => {
    collect({ message: 'boom' });
    expect(error).toHaveBeenCalledWith('Whoops, something went wrong', 'boom');
    expect(error).toHaveBeenCalledTimes(1);
  });
});

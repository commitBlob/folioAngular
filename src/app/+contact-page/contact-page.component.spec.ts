import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { of, throwError } from 'rxjs';

import { ContactPageComponent } from './contact-page.component';
import { ContactPageService } from './contact-page.service';
import { MetaTagsService } from '../shared/meta-tags/meta-tags.service';
import { metaSpy, titleSpy, metaTagsServiceStub } from '../../testing/meta-stubs';

describe('ContactPageComponent', () => {
  let component: ContactPageComponent;
  let contactService: { submitForm: jest.Mock };
  let router: { navigate: jest.Mock };
  let meta: any;
  let title: any;

  beforeEach(() => {
    contactService = { submitForm: jest.fn() };
    router = { navigate: jest.fn() };
    meta = metaSpy();
    title = titleSpy();

    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ContactPageComponent],
      providers: [
        { provide: ContactPageService, useValue: contactService },
        { provide: Router, useValue: router },
        { provide: Meta, useValue: meta },
        { provide: Title, useValue: title },
        { provide: MetaTagsService, useValue: metaTagsServiceStub() }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).overrideTemplate(ContactPageComponent, '');

    component = TestBed.createComponent(ContactPageComponent).componentInstance;
    component.ngOnInit();
  });

  it('should create and build the contact form', () => {
    expect(component).toBeTruthy();
    expect(component.contactForm.contains('name')).toBe(true);
    expect(component.contactForm.contains('email')).toBe(true);
    expect(component.contactForm.contains('message')).toBe(true);
  });

  it('starts with a blank, invalid form and no email error', () => {
    expect(component.contactForm.value).toEqual({ name: '', email: '', message: '' });
    expect(component.contactForm.valid).toBe(false);
    expect(component.emailError).toBe('');
  });

  it('sets the page title and description', () => {
    expect(title.setTitle).toHaveBeenCalledWith('TITLE | Contact Me');
    expect(meta.addTag).toHaveBeenCalledWith({ name: 'description', content: 'Contact Me Page' });
  });

  describe.each([
    ['checkName', 'name', 'Ada'],
    ['doCheckEmail', 'email', 'ada@example.com'],
    ['checkMessage', 'message', 'hello']
  ])('%s', (check: string, field: string, validValue: string) => {
    const flagged = () => (component as any)[check]();

    it(`does not flag an empty ${field} before the user touches it`, () => {
      expect(flagged()).toBeFalsy();
    });

    it(`does not flag a touched, valid ${field}`, () => {
      component.contactForm.controls[field].setValue(validValue);
      component.contactForm.controls[field].markAsTouched();
      expect(flagged()).toBeFalsy();
    });
  });

  it('checkName flags a touched, empty name', () => {
    component.contactForm.controls['name'].markAsTouched();
    expect(component.checkName()).toBeTruthy();
  });

  it('checkMessage flags a touched, empty message', () => {
    component.contactForm.controls['message'].markAsTouched();
    expect(component.checkMessage()).toBeTruthy();
  });

  it('checkEmail reports an invalid email format', () => {
    component.contactForm.controls['email'].setValue('not-an-email');
    component.checkEmail();
    expect(component.emailError).toBe('Email format seems to be invalid');
  });

  it('checkEmail reports a missing email', () => {
    component.contactForm.controls['email'].setValue('');
    component.checkEmail();
    expect(component.emailError).toBe('Please insert your email address');
  });

  it('checkEmail clears the error once the email is corrected', () => {
    component.contactForm.controls['email'].setValue('not-an-email');
    component.checkEmail();
    expect(component.emailError).toBe('Email format seems to be invalid');

    component.contactForm.controls['email'].setValue('ada@example.com');
    component.checkEmail();
    expect(component.emailError).toBe('');
  });

  it('doCheckEmail returns truthy when the touched email is invalid', () => {
    component.contactForm.controls['email'].setValue('bad');
    component.contactForm.controls['email'].markAsTouched();
    expect(component.doCheckEmail()).toBeTruthy();
  });

  it('submitForm posts the form and records a successful response', () => {
    contactService.submitForm.mockReturnValue(of({ status: 'ok' }));
    component.contactForm.setValue({ name: 'Ada', email: 'ada@example.com', message: 'hello' });
    expect(component.animateMe).toBe(false);
    expect(component.formSent).toBe(false);

    component.submitForm();

    expect(component.animateMe).toBe(true);
    expect(contactService.submitForm).toHaveBeenCalledWith({ name: 'Ada', email: 'ada@example.com', message: 'hello' });
    expect(component.responsePayload).toEqual({ status: 'ok' });
    expect(component.formSent).toBe(true);
  });

  it('submitForm records an error response', () => {
    contactService.submitForm.mockReturnValue(throwError('boom'));
    component.contactForm.setValue({ name: 'Ada', email: 'ada@example.com', message: 'hello' });

    component.submitForm();

    expect(component.responsePayload).toBe('boom');
    expect(component.formSent).toBe(true);
  });

  it('submitForm does nothing when the form is invalid', () => {
    component.submitForm();
    expect(contactService.submitForm).not.toHaveBeenCalled();
  });

  it('goBackHome navigates to /about', () => {
    component.goBackHome();
    expect(router.navigate).toHaveBeenCalledWith(['/about']);
  });

  it('debounced email changes trigger validation after 800ms', fakeAsync(() => {
    const spy = jest.spyOn(component, 'doCheckEmail');
    component.contactForm.controls['email'].setValue('bad');
    tick(800);
    expect(spy).toHaveBeenCalled();
  }));

  it('stops validating email changes once the component is destroyed', fakeAsync(() => {
    const spy = jest.spyOn(component, 'doCheckEmail');
    component.ngOnDestroy();
    component.contactForm.controls['email'].setValue('bad');
    tick(800);
    expect(spy).not.toHaveBeenCalled();
  }));

  it('ngOnDestroy is safe to call before ngOnInit', () => {
    const fresh = TestBed.createComponent(ContactPageComponent).componentInstance;
    expect(() => fresh.ngOnDestroy()).not.toThrow();
  });
});

describe('ContactPageComponent template', () => {
  let element: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ContactPageComponent],
      providers: [
        { provide: ContactPageService, useValue: { submitForm: jest.fn() } },
        { provide: Router, useValue: { navigate: jest.fn() } },
        { provide: Meta, useValue: metaSpy() },
        { provide: Title, useValue: titleSpy() },
        { provide: MetaTagsService, useValue: metaTagsServiceStub() }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });
    const fixture = TestBed.createComponent(ContactPageComponent);
    fixture.detectChanges();
    element = fixture.nativeElement;
  });

  it('shows the direct-contact fallback while the form is disabled', () => {
    expect(Array.from(element.querySelectorAll('h2')).map((h) => h.textContent.trim())).toEqual(['Get In Touch']);
    expect(element.querySelectorAll('.response-wrapper').length).toBe(1);
    expect(element.querySelector('.response-wrapper a[href^="https://www.linkedin.com/"]')).not.toBeNull();
    expect(element.querySelector('.response-wrapper a[href^="mailto:"]')).not.toBeNull();
    expect(element.querySelector('form')).toBeNull();
  });
});

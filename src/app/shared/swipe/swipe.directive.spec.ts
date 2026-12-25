import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { SwipeDirective } from './swipe.directive';

@Component({
  template: '<img appSwipe (swipeLeft)="seen.push(\'left\')" (swipeRight)="seen.push(\'right\')">',
  standalone: false
})
class HostComponent {
  seen: string[] = [];
}

interface Point {
  x?: number;
  y?: number;
  time?: number;
  id?: number;
  primary?: boolean;
  button?: number;
}

/** jsdom has no PointerEvent, so build a plain Event carrying the fields the directive reads. */
function pointer(type: string, { x = 0, y = 0, time = 0, id = 1, primary = true, button = 0 }: Point = {}): Event {
  const event = new Event(type, { bubbles: true, cancelable: true });
  const fields = { clientX: x, clientY: y, timeStamp: time, pointerId: id, isPrimary: primary, button };
  Object.entries(fields).forEach(([key, value]) => Object.defineProperty(event, key, { value }));
  return event;
}

describe('SwipeDirective', () => {
  let fixture: ComponentFixture<HostComponent>;
  let img: HTMLImageElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ declarations: [HostComponent, SwipeDirective] });
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    img = fixture.debugElement.query(By.css('img')).nativeElement;
  });

  function gesture(end: Point, start: Point = {}): string[] {
    img.dispatchEvent(pointer('pointerdown', { x: 100, y: 100, time: 1000, ...start }));
    img.dispatchEvent(pointer('pointerup', { x: 100, y: 100, time: 1100, ...end }));
    return fixture.componentInstance.seen;
  }

  it('emits swipeRight for a quick move to the right', () => {
    expect(gesture({ x: 200 })).toEqual(['right']);
  });

  it('emits swipeLeft for a quick move to the left', () => {
    expect(gesture({ x: 0 })).toEqual(['left']);
  });

  it('counts a release outside the image', () => {
    img.dispatchEvent(pointer('pointerdown', { x: 100, time: 1000 }));
    window.dispatchEvent(pointer('pointerup', { x: 200, time: 1100 }));
    expect(fixture.componentInstance.seen).toEqual(['right']);
  });

  it('needs more than 10px of travel', () => {
    expect(gesture({ x: 110, time: 1010 })).toEqual([]);
    expect(gesture({ x: 111, time: 1010 })).toEqual(['right']);
  });

  it('needs more than 0.3px per millisecond', () => {
    expect(gesture({ x: 130 })).toEqual([]);
    expect(gesture({ x: 131 })).toEqual(['right']);
  });

  it('ignores mostly vertical and exactly diagonal moves', () => {
    expect(gesture({ x: 150, y: 200 })).toEqual([]);
    expect(gesture({ x: 180, y: 180 })).toEqual([]);
    expect(gesture({ x: 20, y: 180 })).toEqual([]);
  });

  it('ignores buttons other than the primary one', () => {
    expect(gesture({ x: 200 }, { button: 2 })).toEqual([]);
  });

  it('drops the gesture when a second finger touches', () => {
    img.dispatchEvent(pointer('pointerdown', { x: 100, time: 1000 }));
    img.dispatchEvent(pointer('pointerdown', { x: 120, time: 1010, id: 2, primary: false }));
    window.dispatchEvent(pointer('pointerup', { x: 200, time: 1100 }));
    expect(fixture.componentInstance.seen).toEqual([]);
  });

  it('ignores the release of another pointer', () => {
    expect(gesture({ x: 200, id: 7 })).toEqual([]);
  });

  it('drops a cancelled gesture', () => {
    img.dispatchEvent(pointer('pointerdown', { x: 100, time: 1000 }));
    window.dispatchEvent(pointer('pointercancel'));
    window.dispatchEvent(pointer('pointerup', { x: 200, time: 1100 }));
    expect(fixture.componentInstance.seen).toEqual([]);
  });

  it('emits once per gesture', () => {
    gesture({ x: 200 });
    window.dispatchEvent(pointer('pointerup', { x: 200, time: 1100 }));
    expect(fixture.componentInstance.seen).toEqual(['right']);
  });

  it('ignores a release with no press on the image', () => {
    window.dispatchEvent(pointer('pointerup', { x: 200, time: 1100 }));
    expect(fixture.componentInstance.seen).toEqual([]);
  });

  it('stops the browser dragging the image away', () => {
    const drag = new Event('dragstart', { cancelable: true });
    img.dispatchEvent(drag);
    expect(drag.defaultPrevented).toBe(true);
  });

  // jsdom drops style properties it does not know, so read the bound values; the browser check covers the styles.
  it('keeps touch gestures, selection, dragging and tap highlight off the image', () => {
    const swipe = fixture.debugElement.query(By.directive(SwipeDirective)).injector.get(SwipeDirective);
    expect([swipe.touchAction, swipe.userSelect, swipe.userDrag, swipe.tapHighlight])
      .toEqual(['none', 'none', 'none', 'transparent']);
  });
});

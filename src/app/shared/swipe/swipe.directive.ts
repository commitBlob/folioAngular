import { Directive, EventEmitter, HostBinding, HostListener, Output } from '@angular/core';

/** Travel (px) and speed (px/ms) a gesture must exceed: the values HammerJS used for `swipe`. */
const MIN_DISTANCE = 10;
const MIN_VELOCITY = 0.3;

/** Horizontal swipe by touch, pen or mouse, on Pointer Events. */
@Directive({
  selector: '[appSwipe]',
  standalone: false
})
export class SwipeDirective {
  @Output() swipeLeft = new EventEmitter<void>();
  @Output() swipeRight = new EventEmitter<void>();

  @HostBinding('style.touch-action') readonly touchAction = 'none';
  @HostBinding('style.user-select') readonly userSelect = 'none';
  @HostBinding('style.-webkit-user-drag') readonly userDrag = 'none';
  @HostBinding('style.-webkit-tap-highlight-color') readonly tapHighlight = 'transparent';

  private start: PointerEvent | null = null;

  @HostListener('pointerdown', ['$event'])
  onPointerDown(event: PointerEvent): void {
    // A second finger makes this a pinch or similar, not a swipe.
    this.start = event.isPrimary && event.button === 0 ? event : null;
  }

  // Listen on the window so a swipe that ends outside the element still counts.
  @HostListener('window:pointerup', ['$event'])
  onPointerUp(event: PointerEvent): void {
    const start = this.start;
    if (!start || event.pointerId !== start.pointerId) { return; }
    this.start = null;

    const x = event.clientX - start.clientX;
    const y = event.clientY - start.clientY;
    const velocity = Math.abs(x) / (event.timeStamp - start.timeStamp);
    if (Math.abs(x) > Math.abs(y) && Math.hypot(x, y) > MIN_DISTANCE && velocity > MIN_VELOCITY) {
      (x < 0 ? this.swipeLeft : this.swipeRight).emit();
    }
  }

  @HostListener('window:pointercancel')
  onPointerCancel(): void {
    this.start = null;
  }

  @HostListener('dragstart', ['$event'])
  onDragStart(event: Event): void {
    event.preventDefault();
  }
}

import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'page-not-found',
  templateUrl: 'page-not-found.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class PageNotFoundComponent implements OnInit {
  constructor(private router: Router) {
  }

  goBack() {
    this.router.navigate(['']);
  }

  ngOnInit(): void {
  }
}

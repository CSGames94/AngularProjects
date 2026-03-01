import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appLog]',
  standalone: true,
  host: {
    '(click)': 'onClick()',
  },
})
export class LogDirective {

  private elementRef = inject(ElementRef);

  onClick() {
    console.log('Element clicked:', this.elementRef.nativeElement);
  }

}

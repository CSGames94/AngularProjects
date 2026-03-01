import { Directive, ElementRef, inject, input } from "@angular/core";

@Directive({
    selector: 'a[appSafeLink]',
    standalone: true,
    host: {
        '(click)': 'onClick($event)',
    },
})
export class SafeLinkDirective {
    queryParam = input('myapp', { alias: 'appSafeLink' });
    private hostElementRef = inject<ElementRef<HTMLAnchorElement>>(ElementRef);

    constructor() {
        console.log('SafeLinkDirective is active');
    }

    onClick(event: MouseEvent) {
        const wantsToLeave =window.confirm('This link may be unsafe. Do you want to proceed?');
        if (wantsToLeave) {
            this.hostElementRef.nativeElement.href = this.hostElementRef.nativeElement.href + '?from=' + this.queryParam();
            
            return;
        }
        
        event.preventDefault();
    }
}
import { Directive, HostListener, Input } from "@angular/core";

@Directive({
    selector: '[appDropdownToggle]',
})

export class DropdownToggleDirective{
@Input() className : string = 'show'

constructor(){}

@HostListener('click', ['$event'])
onClick(eve:Event){
    
}
}
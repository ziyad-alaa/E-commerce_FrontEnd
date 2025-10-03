// shared/components/modal/modal.component.ts
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css'],
    standalone: false

})
export class ModalComponent  implements OnInit {
  
  @Input() title = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  isOpen = false;
  
ngOnInit(): void {
   console.log('Modal initialized with title:', this.title);
  }
  open() {
    this.isOpen = true;
  }
  
  close() {
    this.isOpen = false;
  }
}
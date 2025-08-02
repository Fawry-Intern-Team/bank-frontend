import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightTransaction]'
})
export class HighlightTransaction implements OnChanges {
  @Input() appHighlightTransaction: 'type' | 'status' = 'status';
  @Input() value: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) {
      this.applyHighlight();
    }
  }

  private applyHighlight() {
    const color = this.getColor(this.appHighlightTransaction, this.value.toLowerCase());
    this.renderer.setStyle(this.el.nativeElement, 'color', color);
    this.renderer.setStyle(this.el.nativeElement, 'font-weight', '600');
  }

  private getColor(type: string, value: string): string {
    const map: Record<string, Record<string, string>> = {
      status: {
        completed: '#16a34a',  // green-600
        pending: '#facc15',  // yellow-400
        failed: '#dc2626',   // red-600
        default: '#6b7280'   // gray-500
      },
      type: {
        deposit: '#2563eb',  // blue-600
        withdrawal: '#ea580c', // orange-600
        transfer: '#9333ea', // purple-600
        default: '#6b7280'   // gray-500
      }
    };
    return map[type][value] || map[type]['default'];
  }
}

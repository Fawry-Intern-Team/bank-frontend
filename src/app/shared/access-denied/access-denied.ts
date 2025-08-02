import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-access-denied',
   standalone: true,
  imports: [RouterModule],
  templateUrl: './access-denied.html',
  styleUrl: './access-denied.css'
})
export class AccessDenied {
 constructor(private location: Location) {}

goBack(): void {
  this.location.back();
  this.location.back();
}

}

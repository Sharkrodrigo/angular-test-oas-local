import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DefaultService } from './api-oas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{

constructor(public readonly paymentService: DefaultService) {}

  ngOnInit(): void {
   this.paymentService.getPayments().subscribe({
     next: (payments) => {
       console.log('Payments received:', payments);
     },
     error: (error) => {
       console.error('Error fetching payments:', error);
     }
   });
  }
  
  protected readonly title = signal('angular-test-oas-local');

  
}

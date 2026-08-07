import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hello',
  standalone: true,
  imports: [],
  templateUrl: './hello.html',
  styleUrls: ['./hello.scss'],
})
export class Hello {

 protected title = 'Welcome to Modern Angular!'

 protected isDisabled = false;


 protected onClick (): void {
  console.log('Button clicked')
  this.isDisabled = !this.isDisabled;
 }

 protected count = signal(0);

 increaseCounter(): void{
 this.count.update(value => value + 1)
 }

 decreaseCounter(): void {
 this.count.update(value => value - 1)
 }

 resetCounter(): void{
  this.count.set(0)
 }

}

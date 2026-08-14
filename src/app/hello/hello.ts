import { Component, computed, effect, signal } from '@angular/core';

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

 protected doubleCount =  computed(() => this.count() * 2
);

countLog = effect(() => {
  console.log('Count changed:', this.count())
});

//  getDoubleCount():number {

//   console.log('getDoubleCount()');

//   return this.count() * 2;
//  }

 protected increaseCounter(): void{
 this.count.update(value => value + 1)
 }

 protected decreaseCounter(): void {
 this.count.update(value => value - 1)
 }

 protected resetCounter(): void{
  this.count.set(0)
 }

}

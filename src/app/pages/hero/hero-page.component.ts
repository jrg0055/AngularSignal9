import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './hero-page.component.html'
})
export class HeroPageComponent {
  name = 'Ironman';
  age = 45;
  getHeroDescription() {
    return `${ this.name } - ${ this.age }`;
  }
  changeHero() {
    this.name = 'Spiderman';
    this.age = 22;
  }
  resetForm() {
    this.name = 'Ironman';
    this.age = 45;
  }
  changeAge() {
    this.age = 60;
  }

}

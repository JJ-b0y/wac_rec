import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { BodyMain } from './body-main/body-main';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, BodyMain],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('client');
}

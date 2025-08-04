import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  host: {
    '[style.background-image]': '"url(assets/images/page.jpg)"',
     '[style.display]': '"block"',
     '[style.top]': '"0"',
     '[style.left]': '"0"',
     '[style.width]': '"100vw"',
     '[style.height]': '"310vh"',
     '[style.background-size]': '"cover"',
     '[style.background-position]': '"center"',
     '[style.background-repeat]': '"no-repeat"'
   }
})
export class AppComponent {
  title = 'recrutement';
}

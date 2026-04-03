import { Component } from '@angular/core';
import { SideRightComponent } from './components/side-right/side-right.component';
import { SideLeftComponent } from './components/side-left/side-left.component';
import { FeedContentComponent } from './components/feed-content/feed-content.component';

@Component({
  selector: 'app-feed',
  imports: [SideRightComponent, SideLeftComponent, FeedContentComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
})
export class FeedComponent {}

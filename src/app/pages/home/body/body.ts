import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {  Component } from '@angular/core';
import { Search } from "../search/search";

@Component({
  selector: 'app-body',
  imports: [CommonModule, Search],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {
  posts: any[] = [];
  filteredPosts: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('assets/posts.json').subscribe(data => {
       console.log('Posts loaded:', data);
      this.posts = data;
      this.filteredPosts = data; 
    });
  }

  onSearch(input: string) {
    if (!input.trim()) {
      this.filteredPosts = this.posts;
    } else {
      this.filteredPosts = this.posts.filter(post =>
        post.title.toLowerCase().includes(input.toLowerCase()) ||
        post.body.toLowerCase().includes(input.toLowerCase()) ||
        post.id.toString() === input ||
        post.userId.toString() === input
      );
    }
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Project } from './models/project.model';
import { ProjectService } from './services/project.service';
import { ProjectCard } from './components/project-card/project-card';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ProjectCard, Header, Hero],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App implements OnInit {
  projects: Project[] = [];

  private projectService = inject(ProjectService);

  ngOnInit(): void {
    this.projectService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
        console.log('Git:', data);
      },
      error: (err) => {
        console.error('NieGit:', err);
      }
    });
  }
}
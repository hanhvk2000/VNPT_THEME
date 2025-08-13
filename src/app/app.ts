import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  @ViewChild('nav', { static: true }) nav!: ElementRef;
  @ViewChild('navgroup', { static: true }) navgroup!: ElementRef;
  protected title = 'my-app';
  isExpanded = true;
  isExpandedGroup = false;
  isAccountExpanded = false;
  isSettingsExpanded = false;
  constructor(public router: Router) {
    // document.body.setAttribute('cds-theme', 'dark');
    // document.body.toggleAttribute('cds-theme'); 
  }
  isLoginPage(): boolean {
    // console.log('Router URL:', this.router.url.startsWith('/login'));
    // return this.router.url === '/login';
    return ['/login', '/register'].includes(this.router.url);
  }
  onExpandedChange(expanded: any) {
    console.log('expand', expanded)
    console.log('Sidebar:', expanded ? 'Mở rộng' : 'Thu gọn');
    this.isExpanded = expanded.detail;
    //   document.querySelector('cds-navigation').addEventListener('expandedChange', (e) => {
    //  console.log('Navigation expand state changed:', e.detail);
    // });
  }
  toggleSidebar() {
    this.isExpanded = !this.isExpanded;
  }
  ngAfterViewInit() {
    const nativeEl = this.nav.nativeElement;
    nativeEl.addEventListener('expandedChange', (e: any) => {
      console.log('Navigation expand state changed:', e.detail); // true hoặc false
      this.isExpanded = e.detail;
    });
    const groups = nativeEl.querySelectorAll('cds-navigation-group');
    groups.forEach((groupEl: Element) => {
      const groupId = groupEl.getAttribute('data-id');

      groupEl.addEventListener('expandedChange', (e: any) => {
        const isExpanded = e.detail;
        console.log(`Group [${groupId}] expanded:`, isExpanded);

        groups.forEach((el: any) => el.classList.remove('active'));

        if (isExpanded) {
          groupEl.classList.add('active');
        }

        if (groupId === 'account') {
          this.isAccountExpanded = isExpanded;
        } else if (groupId === 'settings') {
          this.isSettingsExpanded = isExpanded;
        }
      });
    });
  }
}

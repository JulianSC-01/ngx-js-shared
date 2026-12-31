import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { beforeEach, describe, expect, test, vi } from "vitest";
import { PageHeaderComponent } from './page-header.component';
import { PageHeaderHostComponent } from './spec/page-header-host.component';

describe('PageHeaderComponent', () => {
  let component: PageHeaderComponent;
  let fixture: ComponentFixture<PageHeaderHostComponent>;

  let titleService: Title;

  let pageHeader: HTMLHeadingElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        PageHeaderComponent,
        PageHeaderHostComponent
      ]
    })
    .compileComponents();

    titleService = TestBed.inject(Title);

    vi.spyOn(titleService, 'setTitle');

    fixture = TestBed.createComponent(PageHeaderHostComponent);
    component = fixture.debugElement.children[0].componentInstance;

    pageHeader = component.header().nativeElement;

    vi.spyOn(pageHeader, 'focus');

    await fixture.whenStable();
  });

  test('should create', () => {
    expect(component).toBeDefined();
  });

  test('should focus on init', () => {
    expect(pageHeader.focus).
      toHaveBeenCalledOnce();
  });

  test('should focus on request', () => {
    component.focus();

    expect(pageHeader.focus).
      toHaveBeenCalledTimes(2);
  });

  test('should set default title', () => {
    expect(titleService.setTitle).
      toHaveBeenLastCalledWith('Page header');
  });

  test('should set custom title', async () => {
    fixture.componentRef.setInput(
      'pageTitle', 'Custom header');

    await fixture.whenStable();

    expect(titleService.setTitle).
      toHaveBeenLastCalledWith('Custom header');
  });
});
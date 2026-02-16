import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Myspace } from './myspace';

describe('Myspace', () => {
  let component: Myspace;
  let fixture: ComponentFixture<Myspace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Myspace]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Myspace);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

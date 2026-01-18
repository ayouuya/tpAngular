import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestAffichage } from './test-affichage';

describe('TestAffichage', () => {
  let component: TestAffichage;
  let fixture: ComponentFixture<TestAffichage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestAffichage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestAffichage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

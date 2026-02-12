import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteGanancias } from './reporte-ganancias';

describe('ReporteGanancias', () => {
  let component: ReporteGanancias;
  let fixture: ComponentFixture<ReporteGanancias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReporteGanancias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteGanancias);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

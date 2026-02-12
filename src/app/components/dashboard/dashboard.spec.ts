import { ComponentFixture, TestBed } from '@angular/core/testing';

// Cambia 'Dashboard' por 'DashboardComponent'
import { DashboardComponent } from './dashboard.component'; 

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Si tu componente es "Standalone" (muy probable en versiones recientes), 
      // debe ir en imports. Si no, va en declarations.
      imports: [DashboardComponent] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Es mejor usar detectChanges() para inicializar el ciclo de vida
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
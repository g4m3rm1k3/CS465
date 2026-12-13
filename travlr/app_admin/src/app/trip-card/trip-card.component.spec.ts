
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from "@angular/common/http";
import { provideHttpClientTesting, HttpTestingController } from "@angular/common/http/testing";
import { provideRouter, Router } from "@angular/router";

import { TripCardComponent } from './trip-card.component';
import { AuthenticationService } from "../services/authentication.service";
import { Trip } from "../models/trip";


const testTrip: Trip = {
  _id: "1",
  code: "GALR120214",
  name: "Gale Reef",
  length: "3 crazy nights",
  start: new Date('2027-02-23'),
  resort: "SNHU",
  perPerson: "1.99",
  image: "reef1.jpg",
  description: "<p>Students discount</p>"
};


describe("TripCardComponent", () => {
  let component: TripCardComponent;
  let fixture: ComponentFixture<TripCardComponent>;
  let httpMock: HttpTestingController;
  let auth: AuthenticationService;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCardComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TripCardComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthenticationService);
    page = fixture.nativeElement;
    component.trip = testTrip;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('shows the trip name, resort and price', () => {
    fixture.detectChanges();
    expect(page.querySelector('.card-header')?.textContent).toContain('Gale Reef');
    expect(page.textContent).toContain('SNHU');
    expect(page.textContent).toContain('$1.99');
  });

  it('hides Edit and Delete when logged out', () => {
    spyOn(auth, 'isLoggedIn').and.returnValue(false);
    fixture.detectChanges();
    expect(page.querySelectorAll('button').length).toBe(0);
  });

  it('shows Edit and Delete when logged in', () => {
    spyOn(auth, 'isLoggedIn').and.returnValue(true);
    fixture.detectChanges();

    const buttons = page.querySelectorAll('button');
    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent).toContain('Edit Trip');
    expect(buttons[1].textContent).toContain('Delete Trip');
  });

  it('Edit saves the trip code and opens the edit form', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate');

    component.editTrip(testTrip);

    expect(localStorage.getItem('tripCode')).toBe('GALR120214');
    expect(router.navigate).toHaveBeenCalledWith(['edit-trip']);
  });

  it('Delete, confirmed, sends DELETE and tells the list', () => {
    spyOn(window, 'confirm').and.returnValue(true);

    let deletedCode = '';
    component.deleted.subscribe((code: string) => deletedCode = code);

    component.deleteTrip(testTrip);

    const req = httpMock.expectOne('http://localhost:3000/api/trips/GALR120214');

    expect(req.request.method).toBe('DELETE');

    req.flush(null, { status: 204, statusText: 'No Content' });

    expect(deletedCode).toBe('GALR120214');
  });

  it('Delete, cancelled, sends nothing', () => {
    spyOn(window, 'confirm').and.returnValue(false);

    component.deleteTrip(testTrip);

    httpMock.expectNone('http://localhost:3000/api/trips/GALR120214');
  });
});

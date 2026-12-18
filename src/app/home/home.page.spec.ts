
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest'; // AÑADIDO: vi para espiar métodos.
import { HomePage } from './home.page';

// describe agrupa las pruebas relacionadas con una unidad.
describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  // Se ejecuta antes de cada it para evitar que un test contamine a otro.
  beforeEach(() => {
    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    // Sin esta llamada, los cambios del componente todavía no se reflejan en el DOM.
    fixture.detectChanges();
  });

  // it describe una sola expectativa de comportamiento.
  it('crea la página', () => {
    // expect inicia la afirmación y toBeTruthy comprueba que existe una instancia.
    expect(component).toBeTruthy();
  });

  describe('Comprobar si es mayor de edad -> mayorDeEdad', () => {

    // AÑADIDO: comprobamos que rechaza las edades menores de 18.
    it('rechaza edades menores de 18', () => {
      expect(component.mayorDeEdad(17)).toBe(false);
    });

    // AÑADIDO: comprobamos que acepta exactamente los 18 años.
    it('acepta la edad límite de 18', () => {
      expect(component.mayorDeEdad(18)).toBe(true);
    });

    // AÑADIDO: comprobamos que acepta edades superiores a 18.
    it('acepta edades mayores de 18', () => {
      expect(component.mayorDeEdad(25)).toBe(true);
    });

  });

  describe('Calcular edad -> calcularEdad', () => {

    // AÑADIDO: comprobamos que calcula la edad a partir del año de nacimiento.
    it('devuelve la edad a partir del año de nacimiento', () => {
      const añoActual = new Date().getFullYear();
      const añoNacimiento = 2000;

      expect(component.calcularEdad(añoNacimiento)).toBe(añoActual - añoNacimiento);
    });

    // AÑADIDO: comprobamos que la edad calculada se puede utilizar para verificar la mayoría de edad.
    it('permite utilizar la edad calculada para comprobar la mayoría de edad', () => {
      const añoActual = new Date().getFullYear();
      const añoNacimiento = añoActual - 20;

      const edad = component.calcularEdad(añoNacimiento);

      expect(component.mayorDeEdad(edad)).toBe(true);
    });

  });

  describe('Comprobar mayoría de edad por año -> esMayorDeEdadPorAño', () => {

    // AÑADIDO: comprobamos que devuelve true cuando la persona es mayor de edad.
    it('devuelve true cuando el año de nacimiento corresponde a una persona mayor de edad', () => {
      const añoActual = new Date().getFullYear();
      const añoNacimiento = añoActual - 20;

      expect(component.esMayorDeEdadPorAño(añoNacimiento)).toBe(true);
    });

    // AÑADIDO: comprobamos que utiliza calcularEdad y mayorDeEdad.
    it('comprueba que calcula la edad y utiliza ese resultado para verificar la mayoría de edad', () => {
      const calcularEdadSpy = vi.spyOn(component, 'calcularEdad')
        .mockReturnValue(20);

      const mayorDeEdadSpy = vi.spyOn(component, 'mayorDeEdad')
        .mockReturnValue(true);

      expect(component.esMayorDeEdadPorAño(2000)).toBe(true);

      expect(calcularEdadSpy).toHaveBeenCalledWith(2000);
      expect(mayorDeEdadSpy).toHaveBeenCalledWith(20);
    });

  });
});
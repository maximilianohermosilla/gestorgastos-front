import { PALETA_GRAFICOS, textoContraste } from './color';

describe('textoContraste', () => {
  it('devuelve texto oscuro para colores claros', () => {
    expect(textoContraste('#ffffff')).toBe('#0a1e18');
    expect(textoContraste('#f1f1f1')).toBe('#0a1e18');
  });

  it('devuelve texto claro para colores oscuros', () => {
    expect(textoContraste('#123456')).toBe('#ffffff');
    expect(textoContraste('#000000')).toBe('#ffffff');
  });

  it('devuelve blanco por defecto', () => {
    expect(textoContraste(null)).toBe('#ffffff');
    expect(textoContraste(undefined)).toBe('#ffffff');
  });
});

describe('PALETA_GRAFICOS', () => {
  it('tiene colores válidos y todos distintos', () => {
    expect(PALETA_GRAFICOS.length).toBeGreaterThanOrEqual(8);
    for (const color of PALETA_GRAFICOS) {
      expect(color).toMatch(/^#[0-9a-f]{6}$/i);
    }
    expect(new Set(PALETA_GRAFICOS).size).toBe(PALETA_GRAFICOS.length);
  });

  it('mantiene los tonos separados entre sí (distancia RGB suficiente)', () => {
    const rgb = PALETA_GRAFICOS.map((hex) => [
      parseInt(hex.substring(1, 3), 16),
      parseInt(hex.substring(3, 5), 16),
      parseInt(hex.substring(5, 7), 16),
    ]);
    let minima = Infinity;
    for (let i = 0; i < rgb.length; i++) {
      for (let j = i + 1; j < rgb.length; j++) {
        const d = Math.hypot(rgb[i][0] - rgb[j][0], rgb[i][1] - rgb[j][1], rgb[i][2] - rgb[j][2]);
        minima = Math.min(minima, d);
      }
    }
    // Dos series contiguas no pueden quedar a menos de 60/255 de distancia.
    expect(minima).toBeGreaterThan(60);
  });
});

import { engagementRate, parseDate, parseMetricsCsv, parseNumber, roi } from "./metrics";

describe("return on investment", () => {
  it("is (revenue − investment) / investment × 100", () => {
    expect(roi(5000, 15000)).toBe(200);
    expect(roi(1000, 2000)).toBe(100);
    expect(roi(1000, 750)).toBe(-25);
  });
  it("has no value when nothing was invested", () => {
    expect(roi(0, 500)).toBeNull();
  });
});

describe("engagement rate", () => {
  it("is likes + comments + shares per 100 views", () => {
    expect(engagementRate({ likes: 320, comments: 45, shares: 60, views: 5000, reach: 4200 })).toBe(8.5);
  });
  it("uses reach when views are not recorded", () => {
    expect(engagementRate({ likes: 30, comments: 10, shares: 10, views: 0, reach: 1000 })).toBe(5);
  });
  it("is 0 without views or reach", () => {
    expect(engagementRate({ likes: 30, comments: 0, shares: 0, views: 0, reach: 0 })).toBe(0);
  });
});

describe("CSV import", () => {
  const now = new Date("2026-12-23T10:00:00Z");

  it("reads Spanish headers, dates and numbers", () => {
    const { rows, errors } = parseMetricsCsv(
      "fecha,plataforma,titulo,vistas,alcance,me_gusta,comentarios,compartidos,clics,inversion,ingresos\n2026-12-01,Instagram,Lanzamiento,5400,4200,320,45,60,110,50,300\n",
      now,
    );
    expect(errors).toEqual([]);
    expect(rows).toEqual([
      { measured_at: "2026-12-01T12:00:00.000Z", platform: "Instagram", title: "Lanzamiento", views: 5400, reach: 4200, likes: 320, comments: 45, shares: 60, clicks: 110, investment: 50, revenue: 300 },
    ]);
  });

  it("accepts semicolons, English headers, quoted text and day-first dates", () => {
    const { rows } = parseMetricsCsv('Date;Platform;Title;Views;Likes\n03/12/2026;LinkedIn;"Caso; de éxito";1.800;95\n', now);
    expect(rows[0]).toMatchObject({ measured_at: "2026-12-03T12:00:00.000Z", platform: "LinkedIn", title: "Caso; de éxito", views: 1800, likes: 95 });
  });

  it("skips and reports rows with a missing platform, a bad date or a bad number", () => {
    const { rows, errors } = parseMetricsCsv("fecha,plataforma,vistas\n2026-12-01,,10\n2026-13-45,TikTok,10\n2026-12-01,TikTok,abc\n2026-12-02,TikTok,25\n", now);
    expect(rows).toHaveLength(1);
    expect(rows[0].views).toBe(25);
    expect(errors).toHaveLength(3);
  });

  it("requires the platform column", () => {
    expect(parseMetricsCsv("fecha,vistas\n2026-12-01,10\n", now)).toEqual({ rows: [], errors: ['Falta la columna "plataforma".'] });
  });

  it("uses today when a row has no date", () => {
    expect(parseMetricsCsv("plataforma,vistas\nX,10\n", now).rows[0].measured_at).toBe(now.toISOString());
  });
});

describe("number and date reading", () => {
  it("understands thousands and decimal separators", () => {
    expect(parseNumber("1.234")).toBe(1234);
    expect(parseNumber("1,234.50")).toBe(1234.5);
    expect(parseNumber("1.234,50")).toBe(1234.5);
    expect(parseNumber("$ 300")).toBe(300);
    expect(parseNumber("12,5")).toBe(12.5);
    expect(parseNumber("")).toBe(0);
  });
  it("rejects impossible dates", () => {
    expect(parseDate("31/02/2026")).toBeNull();
    expect(parseDate("hoy")).toBeNull();
  });
});

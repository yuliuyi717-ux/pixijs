import { RopeGeometry } from '../RopeGeometry';
import { Point } from '~/maths/point/Point';

describe('RopeGeometry', () =>
{
    it('keeps existing uv behavior when no texture width override is applied', () =>
    {
        const geometry = new RopeGeometry({
            points: [new Point(0, 0), new Point(100, 0), new Point(200, 0)],
            width: 50,
            textureScale: 1,
        });

        const uvs = geometry.getBuffer('aUV').data;

        expect(uvs[4]).toBeCloseTo(2, 5);
        expect(uvs[8]).toBeCloseTo(4, 5);
    });

    it('uses internal texture width for uv tiling distance', () =>
    {
        const geometry = new RopeGeometry({
            points: [new Point(0, 0), new Point(100, 0), new Point(200, 0)],
            width: 50,
            textureScale: 1,
        });

        geometry._textureWidth = 200;
        geometry.update();

        const uvs = geometry.getBuffer('aUV').data;

        expect(uvs[4]).toBeCloseTo(0.5, 5);
        expect(uvs[8]).toBeCloseTo(1, 5);
    });

    it('avoids infinities when effective texture width is non-positive', () =>
    {
        const geometry = new RopeGeometry({
            points: [new Point(0, 0), new Point(100, 0)],
            width: 50,
            textureScale: 1,
        });

        geometry._textureWidth = 0;
        geometry.update();

        const uvs = geometry.getBuffer('aUV').data;

        expect(Number.isFinite(uvs[4])).toBe(true);
        expect(uvs[4]).toBeCloseTo(100, 5);
    });
});

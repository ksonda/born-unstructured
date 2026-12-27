import { describe, expect, it } from 'vitest';
import { compileGraph } from '../src/lib/graph/compile.ts';
import { toJsonLd } from '../src/lib/graph/jsonld.ts';
import { toNQuads } from '../src/lib/graph/rdf.ts';
import { pathFor } from '../src/lib/graph/routes.ts';
import { entitySchema, postSchema } from '../src/lib/graph/schema.ts';
import { cutoff, readingsInvolving } from '../src/lib/graph/views.ts';
import { fixture, options } from './fixtures.ts';

const CAMERA = { id: 'reading-1', of: 'baby', property: 'occupancy', sensor: 'camera', result: 'Empty', at: '2026-01-08T01:45:00-05:00', qualifiers: ['blurry'], status: 'rejected' };
const WORKED_OUT = { id: 'reading-2', of: 'baby', property: 'occupancy', result: '2026-01-08T02:55:00-05:00', derivedFrom: ['reading-1'], wakeUp: 3, by: 'dad', status: 'approved' };

/** The fixture household, with a camera. */
const withReadings = (readings: object[]) => {
  const input = fixture();
  for (const [id, type] of [['camera', 'object'], ['occupancy', 'concept'], ['blurry', 'concept']]) {
    input.entities.push({ id, data: entitySchema.parse({ label: id, type }) });
  }
  input.posts[1].data = postSchema.parse({ ...input.posts[1].data, readings });
  return input;
};

describe('sensor readings', () => {
  const SOSA = 'http://www.w3.org/ns/sosa/';
  const BU = 'https://example.test/vocab#';
  const ID = 'https://example.test/id/';
  const XSD = 'http://www.w3.org/2001/XMLSchema#';

  it('publishes each one as a sosa:Observation, not a bu:Observation', async () => {
    const nquads = await toNQuads(toJsonLd(compileGraph(withReadings([CAMERA, WORKED_OUT]), options).graph));
    const type = '<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>';
    expect(nquads).toContain(`<${ID}reading-1> ${type} <${SOSA}Observation> .`);
    expect(nquads).not.toContain(`<${ID}reading-1> ${type} <${BU}Observation> .`);
    expect(nquads).toContain(`<${ID}reading-1> <${SOSA}madeBySensor> <${ID}camera> .`);
    expect(nquads).toContain(`<${ID}reading-1> <${SOSA}hasSimpleResult> "Empty" .`);
    expect(nquads).toContain(`<${ID}reading-1> <${SOSA}resultTime> "2026-01-08T01:45:00-05:00"^^<${XSD}dateTime> .`);
    expect(nquads).toContain(`<${ID}reading-1> <${BU}dataQualifierCode> <${ID}blurry> .`);
    expect(nquads).toContain(`<${ID}reading-1> <${BU}approvalStatus> <${BU}Rejected> .`);
  });

  it('links a worked-out value to its sources', async () => {
    const nquads = await toNQuads(toJsonLd(compileGraph(withReadings([WORKED_OUT, CAMERA]), options).graph));
    expect(nquads).toContain(`<${ID}reading-2> <http://www.w3.org/ns/prov#wasDerivedFrom> <${ID}reading-1> .`);
    expect(nquads).toContain(`<${ID}reading-2> <${SOSA}hasSimpleResult> "2026-01-08T02:55:00-05:00"^^<${XSD}dateTime> .`);
    expect(nquads).toContain(`<${ID}reading-2> <${BU}wakeUpOrdinal> "3"^^<${XSD}integer> .`);
  });

  it('mentions the equipment, resolves to the post and respects time travel', () => {
    const { graph } = compileGraph(withReadings([CAMERA]), options);
    expect(graph.entities.map((e) => e.id)).toEqual(expect.arrayContaining(['camera', 'occupancy', 'blurry']));
    expect(pathFor(graph, 'reading-1')).toBe('/posts/second/#reading-1');
    expect(readingsInvolving(graph, 'camera')).toHaveLength(1);
    expect(cutoff(graph, 1).readings).toEqual([]);
  });

  it('refuses unknown sensors, unknown sources and values from nowhere', () => {
    expect(() => compileGraph(withReadings([{ ...CAMERA, sensor: 'radar' }]), options)).toThrow(/sensor "radar" is not in the entity registry/);
    expect(() => compileGraph(withReadings([{ ...WORKED_OUT, derivedFrom: ['reading-9'] }]), options)).toThrow(/derived from "reading-9"/);
    expect(() => compileGraph(withReadings([{ ...WORKED_OUT, derivedFrom: [] }]), options)).toThrow(/needs either a sensor/);
  });

  it('wants a time with an offset', () => {
    expect(() => withReadings([{ ...CAMERA, at: '2026-01-08T01:45:00' }])).toThrow(/offset/);
  });
});

import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Widen } from '@kz/type-utils/types';
import type {
  $AsDeep,
  $AsShallow,
  $LevelOf,
} from '@kz/type-utils/capabilities';

type Inputs = {
  string: 'hello';
  number: 42;
  bigint: 42n;
  boolean: true;
  null: null;
  undefined: undefined;
  object: { a: 1 };
  array: [1, 2, 3];
  tuple: [number, string];
  nested: { b: { c: 3; d: { e: 'hello'; f: { g: false; h: [1, 2, 3] } } } };
};

const takes = createInputs<Inputs>({
  string: 'string',
  number: 'number',
  bigint: 'bigint',
  boolean: 'boolean',
  null: 'null',
  undefined: 'undefined',
  object: 'object',
  array: 'array',
  tuple: 'tuple',
  nested: 'nested',
});

type Settings = {
  default: $AsShallow;
  deep: $AsDeep;
  level: $LevelOf<2>;
};

const settings = createGroups<Settings>({
  default: 'default',
  deep: 'deep',
  level: 'level',
});

const IS_TRUE = true;

@TestFixture('Widen')
class _ {
  @settings.default
  @takes.string.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['string'], Settings['default']>, string>(IS_TRUE);
  }

  @settings.default
  @takes.number.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['number'], Settings['default']>, number>(IS_TRUE);
  }

  @settings.default
  @takes.bigint.Should('be bigint')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['bigint'], Settings['default']>, bigint>(IS_TRUE);
  }

  @settings.default
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['boolean'], Settings['default']>, boolean>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.null.Should('be null')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['null'], Settings['default']>, null>(IS_TRUE);
  }

  @settings.default
  @takes.undefined.Should('be undefined')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['undefined'], Settings['default']>, undefined>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.object.Should('be un-widened')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['object'], Settings['default']>, { a: 1 }>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.array.Should('be widened to a array of elements')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['array'], Settings['default']>, (1 | 2 | 3)[]>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.tuple.Should('be widened to a tuple of elements')
  [TestNames.new](): void {
    assertTypeIs<
      Widen<Inputs['tuple'], Settings['default']>,
      (number | string)[]
    >(IS_TRUE);
  }

  @settings.default
  @takes.nested.Should('be un-widened')
  [TestNames.new](): void {
    assertTypeIs<
      Widen<Inputs['nested'], Settings['default']>,
      Inputs['nested']
    >(IS_TRUE);
  }

  @settings.level
  @takes.string.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['string'], Settings['level']>, string>(IS_TRUE);
  }

  @settings.level
  @takes.number.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['number'], Settings['level']>, number>(IS_TRUE);
  }

  @settings.level
  @takes.bigint.Should('be bigint')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['bigint'], Settings['level']>, bigint>(IS_TRUE);
  }

  @settings.level
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['boolean'], Settings['level']>, boolean>(IS_TRUE);
  }

  @settings.level
  @takes.null.Should('be null')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['null'], Settings['level']>, null>(IS_TRUE);
  }

  @settings.level
  @takes.undefined.Should('be undefined')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['undefined'], Settings['level']>, undefined>(
      IS_TRUE,
    );
  }

  @settings.level
  @takes.object.Should('be widened')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['object'], Settings['level']>, { a: number }>(
      IS_TRUE,
    );
  }

  @settings.level
  @takes.array.Should('be widened to a array of type')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['array'], Settings['level']>, number[]>(IS_TRUE);
  }

  @settings.level
  @takes.tuple.Should('be widened to a tuple of elements')
  [TestNames.new](): void {
    assertTypeIs<
      Widen<Inputs['tuple'], Settings['level']>,
      (number | string)[]
    >(IS_TRUE);
  }

  @settings.level
  @takes.nested.Should('be widened to specific level')
  [TestNames.new](): void {
    assertTypeIs<
      Widen<Inputs['nested'], Settings['level']>,
      { b: { c: number; d: { e: 'hello'; f: { g: false; h: [1, 2, 3] } } } }
    >(IS_TRUE);
  }

  @settings.deep
  @takes.string.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['string'], Settings['deep']>, string>(IS_TRUE);
  }

  @settings.deep
  @takes.number.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['number'], Settings['deep']>, number>(IS_TRUE);
  }

  @settings.deep
  @takes.bigint.Should('be bigint')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['bigint'], Settings['deep']>, bigint>(IS_TRUE);
  }

  @settings.deep
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['boolean'], Settings['deep']>, boolean>(IS_TRUE);
  }

  @settings.deep
  @takes.null.Should('be null')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['null'], Settings['deep']>, null>(IS_TRUE);
  }

  @settings.deep
  @takes.undefined.Should('be undefined')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['undefined'], Settings['deep']>, undefined>(
      IS_TRUE,
    );
  }

  @settings.deep
  @takes.object.Should('be widened')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['object'], Settings['deep']>, { a: number }>(
      IS_TRUE,
    );
  }

  @settings.deep
  @takes.array.Should('be widened to a array of type')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['array'], Settings['deep']>, number[]>(IS_TRUE);
  }

  @settings.deep
  @takes.tuple.Should('be widened to a tuple of elements')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['tuple'], Settings['deep']>, (number | string)[]>(
      IS_TRUE,
    );
  }

  @settings.deep
  @takes.nested.Should('be widened deeply')
  [TestNames.new](): void {
    assertTypeIs<
      Widen<Inputs['nested'], Settings['deep']>,
      { b: { c: number; d: { e: string; f: { g: boolean; h: number[] } } } }
    >(IS_TRUE);
  }
}

// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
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
  leveled: $LevelOf<2>;
};

const settings = createGroups<Settings>({
  default: 'Default',
  deep: 'Deep',
  leveled: 'Leveled',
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

  @settings.leveled
  @takes.string.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['string'], Settings['leveled']>, string>(IS_TRUE);
  }

  @settings.leveled
  @takes.number.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['number'], Settings['leveled']>, number>(IS_TRUE);
  }

  @settings.leveled
  @takes.bigint.Should('be bigint')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['bigint'], Settings['leveled']>, bigint>(IS_TRUE);
  }

  @settings.leveled
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['boolean'], Settings['leveled']>, boolean>(
      IS_TRUE,
    );
  }

  @settings.leveled
  @takes.null.Should('be null')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['null'], Settings['leveled']>, null>(IS_TRUE);
  }

  @settings.leveled
  @takes.undefined.Should('be undefined')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['undefined'], Settings['leveled']>, undefined>(
      IS_TRUE,
    );
  }

  @settings.leveled
  @takes.object.Should('be widened')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['object'], Settings['leveled']>, { a: number }>(
      IS_TRUE,
    );
  }

  @settings.leveled
  @takes.array.Should('be widened to a array of type')
  [TestNames.new](): void {
    assertTypeIs<Widen<Inputs['array'], Settings['leveled']>, number[]>(
      IS_TRUE,
    );
  }

  @settings.leveled
  @takes.tuple.Should('be widened to a tuple of elements')
  [TestNames.new](): void {
    assertTypeIs<
      Widen<Inputs['tuple'], Settings['leveled']>,
      (number | string)[]
    >(IS_TRUE);
  }

  @settings.leveled
  @takes.nested.Should('be widened to specific leveled')
  [TestNames.new](): void {
    assertTypeIs<
      Widen<Inputs['nested'], Settings['leveled']>,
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

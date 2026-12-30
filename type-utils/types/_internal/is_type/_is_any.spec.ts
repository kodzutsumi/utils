// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Any, Nil } from '@kz/type-utils/types';

import type { _IsAny } from './_is_any.ts';

const IS_TRUE = true;

type AnyType = Any<'i11n#testing'>;
type ObjectType = {
  firstName: string;
  lastName: string;
  office: number;
};

type Inputs = {
  any: AnyType;
  unknown: unknown;
  never: never;
  void: void;
  string: string;
  nil: Nil;
  object: ObjectType;
};

const takes = createInputs<Inputs>({
  any: 'any',
  unknown: 'unknown',
  never: 'never',
  void: 'void',
  string: 'string',
  nil: 'nil',
  object: 'object',
});

@TestFixture('_IsAny')
class _ {
  @takes.any.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_IsAny<Inputs['any']>, true>(IS_TRUE);
  }

  @takes.unknown.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsAny<Inputs['unknown']>, false>(IS_TRUE);
  }

  @takes.never.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsAny<Inputs['never']>, false>(IS_TRUE);
  }

  @takes.void.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsAny<Inputs['void']>, false>(IS_TRUE);
  }

  @takes.string.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsAny<Inputs['string']>, false>(IS_TRUE);
  }

  @takes.nil.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsAny<Inputs['nil']>, false>(IS_TRUE);
  }

  @takes.object.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsAny<Inputs['object']>, false>(IS_TRUE);
  }
}

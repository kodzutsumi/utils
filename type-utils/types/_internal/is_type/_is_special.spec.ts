// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Any, Nil } from '@kz/type-utils/types';

import type { _IsSpecial } from './_is_special.ts';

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

@TestFixture('_IsSpecial')
class _ {
  @takes.any.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_IsSpecial<Inputs['any']>, true>(IS_TRUE);
  }

  @takes.unknown.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_IsSpecial<Inputs['unknown']>, true>(IS_TRUE);
  }

  @takes.never.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_IsSpecial<Inputs['never']>, true>(IS_TRUE);
  }

  @takes.void.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_IsSpecial<Inputs['void']>, true>(IS_TRUE);
  }

  @takes.string.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsSpecial<Inputs['string']>, false>(IS_TRUE);
  }

  @takes.nil.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsSpecial<Inputs['nil']>, false>(IS_TRUE);
  }

  @takes.object.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_IsSpecial<Inputs['object']>, false>(IS_TRUE);
  }
}

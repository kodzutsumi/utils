// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Any, IsNever, Nil } from '@kz/type-utils/types';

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

@TestFixture('IsNever')
class _ {
  @takes.any.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsNever<AnyType>, false>(IS_TRUE);
  }

  @takes.unknown.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsNever<unknown>, false>(IS_TRUE);
  }

  @takes.never.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsNever<never>, true>(IS_TRUE);
  }

  @takes.void.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsNever<void>, false>(IS_TRUE);
  }

  @takes.string.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsNever<string>, false>(IS_TRUE);
  }

  @takes.nil.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsNever<Nil>, false>(IS_TRUE);
  }

  @takes.object.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsNever<ObjectType>, false>(IS_TRUE);
  }
}

// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';
import type { Any, Nil } from '@kz/type-utils/types';
import type { _SpecialToBoolean } from './_special_to_boolean.ts';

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
  nil: 'Nil',
  object: 'object type',
});

@TestFixture('_SpecialToBoolean')
class _ {
  @takes.any.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_SpecialToBoolean<AnyType>, true>(IS_TRUE);
  }

  @takes.unknown.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_SpecialToBoolean<unknown>, false>(IS_TRUE);
  }

  @takes.never.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_SpecialToBoolean<never>, false>(IS_TRUE);
  }

  @takes.void.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_SpecialToBoolean<void>, false>(IS_TRUE);
  }

  @takes.string.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<_SpecialToBoolean<string>, string>(IS_TRUE);
  }

  @takes.nil.Should('be Nil')
  [TestNames.new](): void {
    assertTypeIs<_SpecialToBoolean<Nil>, Nil>(IS_TRUE);
  }

  @takes.object.Should('be object type')
  [TestNames.new](): void {
    assertTypeIs<_SpecialToBoolean<ObjectType>, ObjectType>(IS_TRUE);
  }
}

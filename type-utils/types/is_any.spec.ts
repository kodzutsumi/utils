// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsForward,
  $AsLoose,
  $AsSafe,
  $AsStrict,
  $AsUnified,
} from '@kz/type-utils/capabilities';

import type { Any, IsAny, Nil } from '@kz/type-utils/types';

const IS_TRUE = true;

type AnyType = Any<'i11n#testing'>;
type ObjectType = {
  firstName: string;
  lastName: string;
  office: number;
};

type Settings = {
  default: $AsForward & $AsSafe & $AsUnified & $AsLoose;
  strict: $AsStrict;
};

const settings = createGroups<Settings>({
  default: 'Default',
  strict: 'Strict',
});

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

@TestFixture('IsAny')
class _ {
  @settings.default
  @takes.any.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsAny<AnyType, Settings['default']>, true>(IS_TRUE);
  }

  @settings.default
  @takes.unknown.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsAny<unknown, Settings['default']>, true>(IS_TRUE);
  }

  @settings.default
  @takes.never.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsAny<never, Settings['default']>, true>(IS_TRUE);
  }

  @settings.default
  @takes.void.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsAny<void, Settings['default']>, true>(IS_TRUE);
  }

  @settings.default
  @takes.string.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsAny<string, Settings['default']>, true>(IS_TRUE);
  }

  @settings.default
  @takes.nil.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsAny<Nil, Settings['default']>, true>(IS_TRUE);
  }

  @settings.default
  @takes.object.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsAny<ObjectType, Settings['default']>, true>(IS_TRUE);
  }

  @settings.strict
  @takes.any.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<IsAny<AnyType, Settings['strict']>, true>(IS_TRUE);
  }

  @settings.strict
  @takes.unknown.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsAny<unknown, Settings['strict']>, false>(IS_TRUE);
  }

  @settings.strict
  @takes.never.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsAny<never, Settings['strict']>, false>(IS_TRUE);
  }

  @settings.strict
  @takes.void.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsAny<void, Settings['strict']>, false>(IS_TRUE);
  }

  @settings.strict
  @takes.string.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsAny<string, Settings['strict']>, false>(IS_TRUE);
  }

  @settings.strict
  @takes.nil.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsAny<Nil, Settings['strict']>, false>(IS_TRUE);
  }

  @settings.strict
  @takes.object.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<IsAny<ObjectType, Settings['strict']>, false>(IS_TRUE);
  }
}

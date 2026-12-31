// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $ConditionOf, $Else, $Then } from '@kz/type-utils/capabilities';

import type { _ResolveCondition } from './_resolve_condition.ts';

const IS_TRUE = true;

type Inputs = {
  true: true;
  false: false;
  boolean: boolean;
};

const takes = createInputs<Inputs>({
  true: 'true',
  false: 'false',
  boolean: 'boolean',
});

type Settings = {
  default: null;
  then: $Then<string>;
  else: $Else<number>;
  full: $ConditionOf<string, number>;
};

const settings = createGroups<Settings>({
  default: 'default',
  then: '$Then<string>',
  else: '$Else<number>',
  full: '$ConditionOf<string, number>',
});

@TestFixture('_ResolveCondition')
class _ {
  @settings.default
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<true>, true>(IS_TRUE);
  }

  @settings.default
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<false>, false>(IS_TRUE);
  }

  @settings.default
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<boolean>, boolean>(IS_TRUE);
  }

  @settings.then
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<true, $Then<string>>, string>(IS_TRUE);
  }

  @settings.then
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<false, $Then<string>>, false>(IS_TRUE);
  }

  @settings.then
  @takes.boolean.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<boolean, $Then<string>>, string | false>(
      IS_TRUE,
    );
  }

  @settings.else
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<true, $Else<number>>, true>(IS_TRUE);
  }

  @settings.else
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<false, $Else<number>>, number>(IS_TRUE);
  }

  @settings.else
  @takes.boolean.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<boolean, $Else<number>>, true | number>(
      IS_TRUE,
    );
  }

  @settings.full
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<_ResolveCondition<true, $ConditionOf<string, number>>, string>(
      IS_TRUE,
    );
  }

  @settings.full
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      _ResolveCondition<false, $ConditionOf<string, number>>,
      number
    >(IS_TRUE);
  }

  @settings.full
  @takes.boolean.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      _ResolveCondition<boolean, $ConditionOf<string, number>>,
      string | number
    >(IS_TRUE);
  }
}

// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $AsSafe, $AsUnsafe } from '@kz/type-utils/capabilities';

import type { _ApplyUseUnsafe } from './_apply_use_unsafe.ts';

const IS_TRUE = true;

type Inputs = {
  true: true;
  false: false;
  boolean: boolean;
};

const inputs = createInputs<Inputs>({
  true: 'true',
  false: 'false',
  boolean: 'boolean',
});

type Settings = {
  default: null;
  safe: $AsSafe;
  unsafe: $AsUnsafe;
};

const settings = createGroups<Settings>({
  default: 'No settings',
  safe: '$AsSafe',
  unsafe: '$AsUnsafe',
});

@TestFixture('_ApplyUseUnsafe')
class _ {
  @settings.default
  @inputs.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<true>, true>(IS_TRUE);
  }

  @settings.default
  @inputs.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<false>, false>(IS_TRUE);
  }

  @settings.default
  @inputs.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<boolean>, boolean>(IS_TRUE);
  }

  @settings.safe
  @inputs.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<true, Settings['safe']>, true>(IS_TRUE);
  }

  @settings.safe
  @inputs.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<false, Settings['safe']>, false>(IS_TRUE);
  }

  @settings.safe
  @inputs.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<boolean, Settings['safe']>, boolean>(IS_TRUE);
  }

  @settings.unsafe
  @inputs.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<true, Settings['unsafe']>, true>(IS_TRUE);
  }

  @settings.unsafe
  @inputs.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<false, Settings['unsafe']>, false>(IS_TRUE);
  }

  @settings.unsafe
  @inputs.boolean.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseUnsafe<boolean, Settings['unsafe']>, true>(IS_TRUE);
  }
}

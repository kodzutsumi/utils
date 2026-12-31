// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $AsInitial, $AsInverted } from '@kz/type-utils/capabilities';

import type { _ApplyUseInverted } from './_apply_use_inverted.ts';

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
  initial: $AsInitial;
  inverted: $AsInverted;
};

const settings = createGroups<Settings>({
  default: 'No settings',
  initial: '$AsInitial',
  inverted: '$AsInverted',
});

@TestFixture('_ApplyUseInverted')
class _ {
  @settings.default
  @inputs.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<true>, true>(IS_TRUE);
  }

  @settings.default
  @inputs.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<false>, false>(IS_TRUE);
  }

  @settings.default
  @inputs.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<boolean>, boolean>(IS_TRUE);
  }

  @settings.initial
  @inputs.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<true, Settings['initial']>, true>(IS_TRUE);
  }

  @settings.initial
  @inputs.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<false, Settings['initial']>, false>(IS_TRUE);
  }

  @settings.initial
  @inputs.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<boolean, Settings['initial']>, boolean>(
      IS_TRUE,
    );
  }

  @settings.inverted
  @inputs.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<true, Settings['inverted']>, false>(IS_TRUE);
  }

  @settings.inverted
  @inputs.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<false, Settings['inverted']>, true>(IS_TRUE);
  }

  @settings.inverted
  @inputs.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ApplyUseInverted<boolean, Settings['inverted']>, boolean>(
      IS_TRUE,
    );
  }
}

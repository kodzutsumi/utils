// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $AsSafe, $AsUnsafe } from '@kz/type-utils/capabilities';
import type { _ApplySafety } from './_apply_safety.ts';

const IS_TRUE = true;

type Settings = {
  asSafe: $AsSafe;
  asUnsafe: $AsUnsafe;
};

const settings = createGroups<Settings>({
  asSafe: '$AsSafe *',
  asUnsafe: '$AsUnsafe',
});

type Inputs = {
  boolean: boolean;
  true: true;
  false: false;
};

const takes = createInputs<Inputs>({
  boolean: 'boolean',
  true: 'true',
  false: 'false',
});

@TestFixture('_ApplySafety')
class _ {
  @settings.asSafe
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ApplySafety<Inputs['boolean'], Settings['asSafe']>, boolean>(
      IS_TRUE,
    );
  }

  @settings.asSafe
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplySafety<Inputs['true'], Settings['asSafe']>, true>(
      IS_TRUE,
    );
  }

  @settings.asSafe
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ApplySafety<Inputs['false'], Settings['asSafe']>, false>(
      IS_TRUE,
    );
  }

  @settings.asUnsafe
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ApplySafety<Inputs['boolean'], Settings['asUnsafe']>, true>(
      IS_TRUE,
    );
  }

  @settings.asUnsafe
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ApplySafety<Inputs['true'], Settings['asUnsafe']>, true>(
      IS_TRUE,
    );
  }

  @settings.asUnsafe
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ApplySafety<Inputs['false'], Settings['asUnsafe']>, false>(
      IS_TRUE,
    );
  }
}

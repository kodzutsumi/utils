// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsInverted,
  $AsNullSetting,
  $AsUnsafe,
} from '@kz/type-utils/capabilities';

import type { ResolveBoolean } from './mod.ts';

const IS_TRUE = true;

type Inputs = {
  true: true;
  false: false;
  boolean: boolean;
  zero: 0;
  one: 1;
  empty: '';
  date: Date;
};

const inputs = createInputs<Inputs>({
  true: 'true',
  false: 'false',
  boolean: 'boolean',
  zero: 'zero',
  one: 'one',
  empty: 'empty string',
  date: 'Date',
});

type Settings = {
  defaultInferred: $AsNullSetting;
  inverted: $AsInverted;
  unsafe: $AsUnsafe;
  invertedUnsafe: $AsInverted & $AsUnsafe;
};

const settings = createGroups<Settings>({
  defaultInferred: 'default',
  inverted: '$AsInverted',
  unsafe: '$AsUnsafe',
  invertedUnsafe: '$AsInverted & $AsUnsafe',
});

@TestFixture('ResolveBoolean')
class _ {
  @settings.defaultInferred
  @inputs.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['true'], Settings['defaultInferred']>,
      true
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['false'], Settings['defaultInferred']>,
      false
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['boolean'], Settings['defaultInferred']>,
      boolean
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.zero.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['zero'], Settings['defaultInferred']>,
      false
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.one.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['one'], Settings['defaultInferred']>,
      true
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.empty.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['empty'], Settings['defaultInferred']>,
      false
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.date.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['date'], Settings['defaultInferred']>,
      true
    >(IS_TRUE);
  }

  @settings.inverted
  @inputs.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['true'], Settings['inverted']>,
      false
    >(IS_TRUE);
  }

  @settings.inverted
  @inputs.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['false'], Settings['inverted']>,
      true
    >(IS_TRUE);
  }

  @settings.inverted
  @inputs.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['boolean'], Settings['inverted']>,
      boolean
    >(
      IS_TRUE,
    );
  }

  @settings.inverted
  @inputs.zero.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['zero'], Settings['inverted']>,
      true
    >(IS_TRUE);
  }

  @settings.inverted
  @inputs.one.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['one'], Settings['inverted']>,
      false
    >(IS_TRUE);
  }

  @settings.inverted
  @inputs.empty.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['empty'], Settings['inverted']>,
      true
    >(IS_TRUE);
  }

  @settings.inverted
  @inputs.date.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['date'], Settings['inverted']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafe
  @inputs.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<ResolveBoolean<Inputs['true'], Settings['unsafe']>, true>(
      IS_TRUE,
    );
  }

  @settings.unsafe
  @inputs.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['false'], Settings['unsafe']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafe
  @inputs.boolean.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['boolean'], Settings['unsafe']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafe
  @inputs.zero.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['zero'], Settings['unsafe']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafe
  @inputs.one.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<ResolveBoolean<Inputs['one'], Settings['unsafe']>, true>(
      IS_TRUE,
    );
  }

  @settings.unsafe
  @inputs.empty.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['empty'], Settings['unsafe']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafe
  @inputs.date.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<ResolveBoolean<Inputs['date'], Settings['unsafe']>, true>(
      IS_TRUE,
    );
  }

  @settings.inverted
  @inputs.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['true'], Settings['inverted']>,
      false
    >(IS_TRUE);
  }

  @settings.invertedUnsafe
  @inputs.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['false'], Settings['invertedUnsafe']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.invertedUnsafe
  @inputs.boolean.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['boolean'], Settings['invertedUnsafe']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.invertedUnsafe
  @inputs.zero.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['zero'], Settings['invertedUnsafe']>,
      true
    >(IS_TRUE);
  }

  @settings.invertedUnsafe
  @inputs.one.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['one'], Settings['invertedUnsafe']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.invertedUnsafe
  @inputs.empty.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['empty'], Settings['invertedUnsafe']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.invertedUnsafe
  @inputs.date.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveBoolean<Inputs['date'], Settings['invertedUnsafe']>,
      false
    >(
      IS_TRUE,
    );
  }
}

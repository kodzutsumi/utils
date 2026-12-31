// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsFalseFinal,
  $AsFinal,
  $AsInverted,
  $AsNullSetting,
  $AsTieFinal,
  $AsTrueFinal,
  $AsUnsafe,
  $ConditionOf,
  $Else,
  $Then,
} from '@kz/type-utils/capabilities';

import type { ResolveLogic } from './mod.ts';

const IS_TRUE = true;
type Inputs = {
  true: true;
  false: false;
  boolean: boolean;
  $AsFalseFinal: $AsFalseFinal;
  $AsTrueFinal: $AsTrueFinal;
  $AsTieFinal: $AsTieFinal;
};

const takes = createInputs<Inputs>({
  true: 'true',
  false: 'false',
  boolean: 'boolean',
  $AsFalseFinal: '$AsFalseFinal',
  $AsTrueFinal: '$AsTrueFinal',
  $AsTieFinal: '$AsTieFinal',
});

type Settings = {
  default: $AsNullSetting;
  safeThen: $Then<string>;
  safeElse: $Else<number>;
  safeFullCondition: $ConditionOf<string, number>;
  finalized: $AsFinal;
  finalizedThen: $Then<string> & $AsFinal;
  finalizedElse: $Else<number> & $AsFinal;
  finalizedFullCondition: $ConditionOf<string, number> & $AsFinal;
  inverted: $AsInverted;
  invertedThen: $Then<string> & $AsInverted;
  invertedElse: $Else<number> & $AsInverted;
  invertedFullCondition: $ConditionOf<string, number> & $AsInverted;
  unsafe: $AsUnsafe;
  unsafeThen: $Then<string> & $AsUnsafe;
  unsafeElse: $Else<number> & $AsUnsafe;
  unsafeFullCondition: $ConditionOf<string, number> & $AsUnsafe;
  invertedFinalized: $AsInverted & $AsFinal;
  invertedFinalizedThen: $Then<string> & $AsInverted & $AsFinal;
  invertedFinalizedElse: $Else<number> & $AsInverted & $AsFinal;
  invertedFinalizedFullCondition:
    & $ConditionOf<string, number>
    & $AsInverted
    & $AsFinal;
  unsafeFinalized: $AsUnsafe & $AsFinal;
  unsafeFinalizedThen: $Then<string> & $AsUnsafe & $AsFinal;
  unsafeFinalizedElse: $Else<number> & $AsUnsafe & $AsFinal;
  unsafeFinalizedFullCondition:
    & $ConditionOf<string, number>
    & $AsUnsafe
    & $AsFinal;
  unsafeInverted: $AsUnsafe & $AsInverted;
  unsafeInvertedThen: $Then<string> & $AsUnsafe & $AsInverted;
  unsafeInvertedElse: $Else<number> & $AsUnsafe & $AsInverted;
  unsafeInvertedFullCondition:
    & $ConditionOf<string, number>
    & $AsUnsafe
    & $AsInverted;
  unsafeFinalizedInverted: $AsUnsafe & $AsFinal & $AsInverted;
  unsafeFinalizedInvertedThen:
    & $Then<string>
    & $AsUnsafe
    & $AsFinal
    & $AsInverted;
  unsafeFinalizedInvertedElse:
    & $Else<number>
    & $AsUnsafe
    & $AsFinal
    & $AsInverted;
  unsafeFinalizedInvertedFullCondition:
    & $ConditionOf<string, number>
    & $AsUnsafe
    & $AsFinal
    & $AsInverted;
};

const settings = createGroups<Settings>({
  default: 'Default/inferred',
  safeThen: 'Safe then',
  safeElse: 'Safe else',
  safeFullCondition: 'Safe full condition',
  finalized: 'Finalized',
  finalizedThen: 'Finalized then',
  finalizedElse: 'Finalized else',
  finalizedFullCondition: 'Finalized full condition',
  inverted: 'Inverted',
  invertedThen: 'Inverted then',
  invertedElse: 'Inverted else',
  invertedFullCondition: 'Inverted full condition',
  unsafe: 'Unsafe',
  unsafeThen: 'Unsafe then',
  unsafeElse: 'Unsafe else',
  unsafeFullCondition: 'Unsafe full condition',
  invertedFinalized: 'Inverted finalized',
  invertedFinalizedThen: 'Inverted finalized then',
  invertedFinalizedElse: 'Inverted finalized else',
  invertedFinalizedFullCondition: 'Inverted finalized full condition',
  unsafeFinalized: 'Unsafe finalized',
  unsafeFinalizedThen: 'Unsafe finalized then',
  unsafeFinalizedElse: 'Unsafe finalized else',
  unsafeFinalizedFullCondition: 'Unsafe finalized full condition',
  unsafeInverted: 'Unsafe inverted',
  unsafeInvertedThen: 'Unsafe inverted then',
  unsafeInvertedElse: 'Unsafe inverted else',
  unsafeInvertedFullCondition: 'Unsafe inverted full condition',
  unsafeFinalizedInverted: 'Unsafe finalized inverted',
  unsafeFinalizedInvertedThen: 'Unsafe finalized inverted then',
  unsafeFinalizedInvertedElse: 'Unsafe finalized inverted else',
  unsafeFinalizedInvertedFullCondition:
    'Unsafe finalized inverted full condition',
});

@TestFixture('ResolveLogic')
class _ {
  @settings.default
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<ResolveLogic<Inputs['true'], Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['default']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['default']>,
      boolean
    >(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.$AsTrueFinal.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['default']>,
      boolean
    >(IS_TRUE);
  }

  @settings.default
  @takes.$AsFalseFinal.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['default']>,
      boolean
    >(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.$AsTieFinal.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['default']>,
      boolean
    >(
      IS_TRUE,
    );
  }

  @settings.safeThen
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['safeThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.safeThen
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['safeThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.safeThen
  @takes.boolean.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['safeThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.safeThen
  @takes.$AsTrueFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['safeThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.safeThen
  @takes.$AsFalseFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['safeThen']>,
      string | false
    >(
      IS_TRUE,
    );
  }

  @settings.safeThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['safeThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.safeElse
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['safeElse']>,
      true
    >(IS_TRUE);
  }

  @settings.safeElse
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['safeElse']>,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.safeElse
  @takes.boolean.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['safeElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.safeElse
  @takes.$AsTrueFinal.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['safeElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.safeElse
  @takes.$AsFalseFinal.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['safeElse']>,
      true | number
    >(
      IS_TRUE,
    );
  }

  @settings.safeElse
  @takes.$AsTieFinal.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['safeElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.safeFullCondition
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['safeFullCondition']>,
      string
    >(IS_TRUE);
  }

  @settings.safeFullCondition
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['safeFullCondition']>,
      number
    >(IS_TRUE);
  }

  @settings.safeFullCondition
  @takes.boolean.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['safeFullCondition']>,
      string | number
    >(IS_TRUE);
  }

  @settings.safeFullCondition
  @takes.$AsTrueFinal.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['safeFullCondition']>,
      string | number
    >(IS_TRUE);
  }

  @settings.safeFullCondition
  @takes.$AsFalseFinal.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['safeFullCondition']
      >,
      string | number
    >(
      IS_TRUE,
    );
  }

  @settings.safeFullCondition
  @takes.$AsTieFinal.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['safeFullCondition']>,
      string | number
    >(IS_TRUE);
  }

  @settings.finalized
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['finalized']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.finalized
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['finalized']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.finalized
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['finalized']>,
      boolean
    >(
      IS_TRUE,
    );
  }

  @settings.finalized
  @takes.$AsTrueFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['finalized']>,
      true
    >(IS_TRUE);
  }

  @settings.finalized
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['finalized']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.finalized
  @takes.$AsTieFinal.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['finalized']>,
      boolean
    >(IS_TRUE);
  }

  @settings.finalizedThen
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['finalizedThen']>,
      string
    >(IS_TRUE);
  }

  @settings.finalizedThen
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['finalizedThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.finalizedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['finalizedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.finalizedThen
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['finalizedThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.finalizedThen
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['finalizedThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.finalizedThen
  @takes.boolean.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['finalizedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.finalizedThen
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['finalizedThen']>,
      string
    >(IS_TRUE);
  }

  @settings.finalizedThen
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['finalizedThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.finalizedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['finalizedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.finalizedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['finalizedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.finalizedElse
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['finalizedElse']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.finalizedElse
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['finalizedElse']>,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.finalizedElse
  @takes.boolean.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['finalizedElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.finalizedElse
  @takes.$AsTrueFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['finalizedElse']>,
      true
    >(IS_TRUE);
  }

  @settings.finalizedElse
  @takes.$AsFalseFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['finalizedElse']>,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.finalizedElse
  @takes.$AsTieFinal.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['finalizedElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.finalizedFullCondition
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['finalizedFullCondition']>,
      string
    >(IS_TRUE);
  }

  @settings.finalizedFullCondition
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['finalizedFullCondition']>,
      number
    >(IS_TRUE);
  }

  @settings.finalizedFullCondition
  @takes.boolean.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['finalizedFullCondition']>,
      string | number
    >(IS_TRUE);
  }

  @settings.finalizedFullCondition
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['finalizedFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.finalizedFullCondition
  @takes.$AsFalseFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['finalizedFullCondition']
      >,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.finalizedFullCondition
  @takes.$AsTieFinal.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['finalizedFullCondition']
      >,
      string | number
    >(IS_TRUE);
  }

  @settings.inverted
  @takes.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['inverted']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.inverted
  @takes.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['inverted']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.inverted
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['inverted']>,
      boolean
    >(
      IS_TRUE,
    );
  }

  @settings.inverted
  @takes.$AsTrueFinal.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['inverted']>,
      boolean
    >(IS_TRUE);
  }

  @settings.inverted
  @takes.$AsFalseFinal.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['inverted']>,
      boolean
    >(
      IS_TRUE,
    );
  }

  @settings.inverted
  @takes.$AsTieFinal.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['inverted']>,
      boolean
    >(IS_TRUE);
  }

  @settings.invertedThen
  @takes.$AsTrueFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['invertedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedThen
  @takes.$AsFalseFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['invertedThen']>,
      string | false
    >(
      IS_TRUE,
    );
  }

  @settings.invertedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['invertedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedThen
  @takes.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['invertedThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.invertedThen
  @takes.false.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['invertedThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.invertedThen
  @takes.boolean.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['invertedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedThen
  @takes.$AsTrueFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['invertedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedThen
  @takes.$AsFalseFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['invertedThen']>,
      string | false
    >(
      IS_TRUE,
    );
  }

  @settings.invertedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['invertedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['invertedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedElse
  @takes.true.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['invertedElse']>,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.invertedElse
  @takes.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['invertedElse']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.invertedElse
  @takes.boolean.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['invertedElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.invertedElse
  @takes.$AsTrueFinal.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['invertedElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.invertedElse
  @takes.$AsFalseFinal.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['invertedElse']>,
      true | number
    >(
      IS_TRUE,
    );
  }

  @settings.invertedElse
  @takes.$AsTieFinal.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['invertedElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.invertedFullCondition
  @takes.true.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['invertedFullCondition']>,
      number
    >(IS_TRUE);
  }

  @settings.invertedFullCondition
  @takes.false.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['invertedFullCondition']>,
      string
    >(IS_TRUE);
  }

  @settings.invertedFullCondition
  @takes.boolean.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['invertedFullCondition']>,
      string | number
    >(IS_TRUE);
  }

  @settings.invertedFullCondition
  @takes.$AsTrueFinal.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['invertedFullCondition']
      >,
      string | number
    >(IS_TRUE);
  }

  @settings.invertedFullCondition
  @takes.$AsFalseFinal.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['invertedFullCondition']
      >,
      string | number
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFullCondition
  @takes.$AsTieFinal.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['invertedFullCondition']
      >,
      string | number
    >(IS_TRUE);
  }

  @settings.unsafe
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<ResolveLogic<Inputs['true'], Settings['unsafe']>, true>(
      IS_TRUE,
    );
  }

  @settings.unsafe
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafe']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafe
  @takes.boolean.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafe']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafe
  @takes.$AsTrueFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['unsafe']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafe
  @takes.$AsFalseFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['unsafe']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafe
  @takes.$AsTieFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafe']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafeThen
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['unsafeThen']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeThen
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['unsafeThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeThen
  @takes.$AsTieFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeThen']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeThen
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeThen
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeThen
  @takes.boolean.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeThen']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeThen
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['unsafeThen']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeThen
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['unsafeThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeThen
  @takes.$AsTieFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeThen']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeThen
  @takes.$AsTieFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeThen']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeElse
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeElse']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeElse
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeElse']>,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeElse
  @takes.boolean.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeElse']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafeElse
  @takes.$AsTrueFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['unsafeElse']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafeElse
  @takes.$AsFalseFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['unsafeElse']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeElse
  @takes.$AsTieFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeElse']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafeFullCondition
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeFullCondition']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFullCondition
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeFullCondition']>,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFullCondition
  @takes.boolean.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeFullCondition']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFullCondition
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFullCondition
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFullCondition']
      >,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFullCondition
  @takes.$AsTieFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.invertedFinalized
  @takes.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['invertedFinalized']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalized
  @takes.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['invertedFinalized']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalized
  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['invertedFinalized']>,
      boolean
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalized
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['invertedFinalized']>,
      false
    >(IS_TRUE);
  }

  @settings.invertedFinalized
  @takes.$AsFalseFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['invertedFinalized']
      >,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalized
  @takes.$AsTieFinal.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['invertedFinalized']>,
      boolean
    >(IS_TRUE);
  }

  @settings.invertedFinalizedThen
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['invertedFinalizedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.invertedFinalizedThen
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['invertedFinalizedThen']
      >,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalizedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['invertedFinalizedThen']
      >,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedFinalizedThen
  @takes.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['invertedFinalizedThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalizedThen
  @takes.false.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['invertedFinalizedThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalizedThen
  @takes.boolean.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['invertedFinalizedThen']>,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedFinalizedThen
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['invertedFinalizedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.invertedFinalizedThen
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['invertedFinalizedThen']
      >,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalizedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['invertedFinalizedThen']
      >,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedFinalizedThen
  @takes.$AsTieFinal.Should('be string | false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['invertedFinalizedThen']
      >,
      string | false
    >(IS_TRUE);
  }

  @settings.invertedFinalizedElse
  @takes.true.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['invertedFinalizedElse']>,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalizedElse
  @takes.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['invertedFinalizedElse']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalizedElse
  @takes.boolean.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['invertedFinalizedElse']>,
      true | number
    >(IS_TRUE);
  }

  @settings.invertedFinalizedElse
  @takes.$AsTrueFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['invertedFinalizedElse']
      >,
      number
    >(IS_TRUE);
  }

  @settings.invertedFinalizedElse
  @takes.$AsFalseFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['invertedFinalizedElse']
      >,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalizedElse
  @takes.$AsTieFinal.Should('be true | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['invertedFinalizedElse']
      >,
      true | number
    >(IS_TRUE);
  }

  @settings.invertedFinalizedFullCondition
  @takes.true.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['true'],
        Settings['invertedFinalizedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.invertedFinalizedFullCondition
  @takes.false.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['false'],
        Settings['invertedFinalizedFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.invertedFinalizedFullCondition
  @takes.boolean.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['boolean'],
        Settings['invertedFinalizedFullCondition']
      >,
      string | number
    >(IS_TRUE);
  }

  @settings.invertedFinalizedFullCondition
  @takes.$AsTrueFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['invertedFinalizedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.invertedFinalizedFullCondition
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['invertedFinalizedFullCondition']
      >,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.invertedFinalizedFullCondition
  @takes.$AsTieFinal.Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['invertedFinalizedFullCondition']
      >,
      string | number
    >(IS_TRUE);
  }

  @settings.unsafeFinalized
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeFinalized']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalized
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeFinalized']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalized
  @takes.boolean.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeFinalized']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalized
  @takes.$AsTrueFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['unsafeFinalized']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafeFinalized
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['unsafeFinalized']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalized
  @takes.$AsTieFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeFinalized']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedThen
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedThen']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedThen
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedThen']
      >,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedThen
  @takes.$AsTieFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedThen']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedThen
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeFinalizedThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedThen
  @takes.false.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeFinalizedThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedThen
  @takes.boolean.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeFinalizedThen']>,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedThen
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedThen']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedThen
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedThen']
      >,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedThen
  @takes.$AsTieFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedThen']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedThen
  @takes.$AsTieFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedThen']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedElse
  @takes.true.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeFinalizedElse']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedElse
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeFinalizedElse']>,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedElse
  @takes.boolean.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeFinalizedElse']>,
      true
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedElse
  @takes.$AsTrueFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedElse']
      >,
      true
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedElse
  @takes.$AsFalseFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedElse']
      >,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedElse
  @takes.$AsTieFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedElse']
      >,
      true
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedFullCondition
  @takes.true.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['true'],
        Settings['unsafeFinalizedFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedFullCondition
  @takes.false.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['false'],
        Settings['unsafeFinalizedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedFullCondition
  @takes.boolean.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['boolean'],
        Settings['unsafeFinalizedFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedFullCondition
  @takes.$AsTrueFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedFullCondition
  @takes.$AsFalseFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedFullCondition']
      >,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedFullCondition
  @takes.$AsTieFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeInverted
  @takes.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeInverted']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInverted
  @takes.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeInverted']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInverted
  @takes.boolean.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeInverted']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInverted
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTrueFinal'], Settings['unsafeInverted']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafeInverted
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsFalseFinal'], Settings['unsafeInverted']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInverted
  @takes.$AsTieFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeInverted']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafeInvertedThen
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeInvertedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeInvertedThen
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeInvertedThen']
      >,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInvertedThen
  @takes.$AsTieFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeInvertedThen']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafeInvertedThen
  @takes.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeInvertedThen']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInvertedThen
  @takes.false.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeInvertedThen']>,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInvertedThen
  @takes.boolean.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeInvertedThen']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafeInvertedThen
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeInvertedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeInvertedThen
  @takes.$AsFalseFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeInvertedThen']
      >,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInvertedThen
  @takes.$AsTieFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeInvertedThen']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafeInvertedThen
  @takes.$AsTieFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeInvertedThen']>,
      false
    >(IS_TRUE);
  }

  @settings.unsafeInvertedElse
  @takes.true.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeInvertedElse']>,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInvertedElse
  @takes.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeInvertedElse']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInvertedElse
  @takes.boolean.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['boolean'], Settings['unsafeInvertedElse']>,
      number
    >(IS_TRUE);
  }

  @settings.unsafeInvertedElse
  @takes.$AsTrueFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeInvertedElse']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeInvertedElse
  @takes.$AsFalseFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeInvertedElse']
      >,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInvertedElse
  @takes.$AsTieFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['$AsTieFinal'], Settings['unsafeInvertedElse']>,
      number
    >(IS_TRUE);
  }

  @settings.unsafeInvertedFullCondition
  @takes.true.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['true'],
        Settings['unsafeInvertedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeInvertedFullCondition
  @takes.false.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['false'],
        Settings['unsafeInvertedFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeInvertedFullCondition
  @takes.boolean.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['boolean'],
        Settings['unsafeInvertedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeInvertedFullCondition
  @takes.$AsTrueFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeInvertedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeInvertedFullCondition
  @takes.$AsFalseFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeInvertedFullCondition']
      >,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeInvertedFullCondition
  @takes.$AsTieFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeInvertedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInverted
  @takes.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['true'], Settings['unsafeFinalizedInverted']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInverted
  @takes.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<Inputs['false'], Settings['unsafeFinalizedInverted']>,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInverted
  @takes.boolean.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['boolean'],
        Settings['unsafeFinalizedInverted']
      >,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInverted
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedInverted']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInverted
  @takes.$AsFalseFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedInverted']
      >,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInverted
  @takes.$AsTieFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedInverted']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.$AsTieFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.true.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['true'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.false.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['false'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.boolean.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['boolean'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.$AsTrueFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.$AsTieFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedThen
  @takes.$AsTieFinal.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedInvertedThen']
      >,
      false
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedElse
  @takes.true.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['true'],
        Settings['unsafeFinalizedInvertedElse']
      >,
      number
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInvertedElse
  @takes.false.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['false'],
        Settings['unsafeFinalizedInvertedElse']
      >,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInvertedElse
  @takes.boolean.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['boolean'],
        Settings['unsafeFinalizedInvertedElse']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedElse
  @takes.$AsTrueFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedInvertedElse']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedElse
  @takes.$AsFalseFinal.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedInvertedElse']
      >,
      true
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInvertedElse
  @takes.$AsTieFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedInvertedElse']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedFullCondition
  @takes.true.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['true'],
        Settings['unsafeFinalizedInvertedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedFullCondition
  @takes.false.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['false'],
        Settings['unsafeFinalizedInvertedFullCondition']
      >,
      string
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedFullCondition
  @takes.boolean.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['boolean'],
        Settings['unsafeFinalizedInvertedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedFullCondition
  @takes.$AsTrueFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTrueFinal'],
        Settings['unsafeFinalizedInvertedFullCondition']
      >,
      number
    >(IS_TRUE);
  }

  @settings.unsafeFinalizedInvertedFullCondition
  @takes.$AsFalseFinal.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsFalseFinal'],
        Settings['unsafeFinalizedInvertedFullCondition']
      >,
      string
    >(
      IS_TRUE,
    );
  }

  @settings.unsafeFinalizedInvertedFullCondition
  @takes.$AsTieFinal.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveLogic<
        Inputs['$AsTieFinal'],
        Settings['unsafeFinalizedInvertedFullCondition']
      >,
      number
    >(IS_TRUE);
  }
}
